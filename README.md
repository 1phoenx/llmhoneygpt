# HoneyGPT

HoneyGPT is a Cowrie-based SSH/Telnet honeypot extended with ChatGPT/OpenAI-compatible terminal response generation.

The related paper, **"HoneyGPT: Breaking the trilemma in honeypots with large language models"**, has been published in **Computer Networks**, Volume 282, Article 112223, 2026. DOI: [10.1016/j.comnet.2026.112223](https://doi.org/10.1016/j.comnet.2026.112223).

Paper: [https://doi.org/10.1016/j.comnet.2026.112223](https://doi.org/10.1016/j.comnet.2026.112223)

This repository was reconstructed from the deployable Docker image used by the original project. Runtime logs, cached bytecode, local Docker metadata, and embedded cloud credentials were removed before publication.

## Paper Overview

The paper frames terminal honeypot design as a **trilemma among flexibility, interaction level, and deceptive capability**. Programmatic honeypots such as Cowrie are scalable and controllable, but their fixed command logic can limit complex interaction and expose rigid behavior. Real-system honeypots provide authentic environments, but they are harder to customize, manage, and safely operate at scale. HoneyGPT is proposed to break this trilemma by turning terminal interaction into an LLM-driven question-answer process while retaining Cowrie as the protocol-facing honeypot substrate.

HoneyGPT consists of three components:

- **Terminal Protocol Proxy**: reuses Cowrie-style SSH/Telnet handling to receive attacker commands and return terminal responses.
- **Prompt Manager**: converts each attacker command into a structured prompt, parses the model response, and maintains honeypot state across the session.
- **ChatGPT/OpenAI-compatible model**: generates terminal output and state-analysis results from the prompt.

![HoneyGPT framework and prompt constitution](docs/figures/honeygpt-framework.jpg)

*Figure: HoneyGPT framework and prompt constitution, adapted from the accepted Computer Networks paper.*

The Prompt Manager is the core of the paper. For the `i`-th interaction, HoneyGPT asks the model to produce three values: terminal output `A_i`, new system change `C_i`, and impact factor `F_i`. The prompt is constructed from six parts: attacker command `Q_i`, question enhancement instructions, honeypot principles `P`, honeypot settings `S`, system state register `SR_i`, and interaction history `H_i`.

Two CoT-inspired strategies are used to make long attacker sessions more consistent:

- **Question Enhancement** decomposes each command-response task into three sub-tasks: generate terminal output, describe how the system state changes, and assign an impact score to the command. The state-change result is fed into later prompts so that follow-up commands can reflect prior actions.
- **Memory Pruning** manages context-window pressure. HoneyGPT keeps interaction history and decays each record's impact score with a weaken factor. When the prompt approaches the context limit, low-impact history is pruned while the system state register is retained.

![Prompt Manager workflow](docs/figures/prompt-manager-workflow.jpg)

*Figure: Prompt Manager workflow for prompt construction, response parsing, memory updating, and memory pruning.*

![Question Enhancement example](docs/figures/question-enhancement-example.jpg)

*Figure: Question Enhancement example showing how HoneyGPT tracks terminal output, system changes, and impact factors across related commands.*

For practical deployment, the paper proposes a **hybrid deployment strategy**. Simple deterministic commands can be routed to an emulated honeypot or served from cached HoneyGPT responses, while context-sensitive or novel command sequences are handled by the LLM. This reduces LLM query cost and rate pressure while preserving realistic behavior for high-value interactions.

![HoneyGPT hybrid deployment strategy](docs/figures/hybrid-deployment-strategy.png)

*Figure: Generated auxiliary diagram of the HoneyGPT hybrid deployment strategy for README readers.*

The evaluation has two parts. The baseline evaluation replays Cowrie-captured attack sessions and compares HoneyGPT with Cowrie and real systems across deception, interaction level, and flexibility. The field evaluation deploys HoneyGPT and Cowrie simultaneously for three months, showing that HoneyGPT can better satisfy attacker intent, support complex command combinations, reduce rigid honeypot fingerprints, and reveal additional ATT&CK-style behaviors. With the hybrid strategy, only a small fraction of attacker commands require LLM calls, keeping the deployment cost-effective.

## Run With Docker

```bash
cp .env.example .env
# Edit .env and set your own OpenAI API key, model, and optional OpenAI-compatible base URL.
docker compose up --build
```

The compose file follows the original deployment style: host networking, host time synchronization, bind-mounted log directories, and a bind-mounted Cowrie configuration directory. By default it uses:

- HoneyGPT JSON logs: `./var/json`
- Cowrie native logs: `./var/log/cowrie`
- Cowrie TTY replay logs: `./var/lib/cowrie/tty`
- Cowrie config: `./etc`

You can override these with `HONEYGPT_JSON_LOG_DIR`, `COWRIE_LOG_DIR`, `COWRIE_TTY_DIR`, and `HONEYGPT_ETC_DIR` in `.env`.

The container listens on:

- SSH honeypot: `localhost:2222`
- Telnet honeypot: `localhost:2223`

The legacy single-container command is also supported:

```bash
mkdir -p /opt/honeygpt/logs/json /opt/honeygpt/logs/cowrie /opt/honeygpt/logs/tty /opt/honeygpt/etc
chown -R 1000:1000 /opt/honeygpt/logs

docker run --net=host --name=honeygpt -d \
  --env-file .env \
  -v /etc/localtime:/etc/localtime:ro \
  -v /opt/honeygpt/logs/json:/cowrie/cowrie-git/var/json \
  -v /opt/honeygpt/logs/cowrie:/cowrie/cowrie-git/var/log/cowrie \
  -v /opt/honeygpt/logs/tty:/cowrie/cowrie-git/var/lib/cowrie/tty \
  -v /opt/honeygpt/etc:/cowrie/cowrie-git/etc \
  honeygpt start -n
```

The image now includes `share/cowrie/fs.pickle`. The old post-start command `docker cp fs.pickle honeygpt:/cowrie/cowrie-git/share/cowrie/` is only needed if you want to replace the default virtual filesystem with a custom one.

When using bind mounts, make sure the log directories are writable by the container user. The image runs as UID/GID `1000:1000` (`cowrie`). The TTY replay directory is mounted directly at `/cowrie/cowrie-git/var/lib/cowrie/tty`.

## Configuration

HoneyGPT reads ChatGPT/OpenAI-compatible API settings from environment variables:

- `OPENAI_API_KEY`
- `OPENAI_MODEL`
- `OPENAI_BASE_URL`
- `OPENAI_TIMEOUT`

`.env.example` is a format template only. Put real API credentials in your local `.env` file and do not commit it.

Leave `OPENAI_BASE_URL` empty for the official OpenAI API. Set it only when using an OpenAI-compatible gateway or self-hosted endpoint.

`OPENAI_TIMEOUT` defaults to `10` seconds. The model request is intentionally bounded so API failures do not keep the honeypot session waiting for long retry loops.

Set `dst_host` if you need HoneyGPT JSON logs to report a fixed destination IP instead of auto-detecting one from the host network.

HoneyGPT JSON interaction logs are written to `/cowrie/cowrie-git/var/json` inside the container. Cowrie native logs are written to `/cowrie/cowrie-git/var/log/cowrie`, and TTY replay logs are written to `/cowrie/cowrie-git/var/lib/cowrie/tty`.

## Security Notice

Do not commit `.env`, runtime logs, captured attacker files, private SSH host keys, or Docker image archives. Rotate any key that was ever embedded in an image or runtime environment before publishing the repository.

Do not upload the publisher-formatted Computer Networks PDF to this repository unless the article license explicitly permits it. Prefer linking the DOI or adding the accepted manuscript according to the journal policy.

## Citation

If you use HoneyGPT in academic work, please cite:

```bibtex
@article{wang2026honeygpt,
  title = {HoneyGPT: Breaking the trilemma in honeypots with large language models},
  author = {Wang, Ziyang and You, Jianzhou and Wang, Haining and Yuan, Tianwei and Lv, Shichao and Wang, Yang and Sun, Limin},
  journal = {Computer Networks},
  volume = {282},
  pages = {112223},
  year = {2026},
  doi = {10.1016/j.comnet.2026.112223},
  url = {https://doi.org/10.1016/j.comnet.2026.112223}
}
```

## License

HoneyGPT is a derivative work of Cowrie and reuses Cowrie SSH/Telnet protocol handling, session management, filesystem emulation, and related components.

The Cowrie-derived components remain under the original Cowrie BSD-3-Clause license terms. HoneyGPT-specific modifications and additions are released under the same BSD-3-Clause terms for compatibility. See [LICENSE.rst](LICENSE.rst), [NOTICE](NOTICE), and [docs/LICENSE.rst](docs/LICENSE.rst).

This repository is not an official Cowrie release, and the Cowrie authors do not endorse or promote HoneyGPT unless they have given explicit prior written permission.
