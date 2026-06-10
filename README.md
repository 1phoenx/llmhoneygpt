# 🍯 HoneyGPT — An LLM-Powered SSH/Telnet Honeypot

> **Turn a static honeypot into an attacker that thinks.** HoneyGPT extends [Cowrie](https://github.com/cowrie/cowrie) with large language models so the terminal *generates* believable, stateful responses instead of replaying hard-coded ones — breaking the long-standing trade-off between **flexibility, interaction depth, and deceptive realism**.

[![Paper - Computer Networks 2026](https://img.shields.io/badge/Paper-Computer%20Networks%202026-b31b1b.svg)](https://doi.org/10.1016/j.comnet.2026.112223)
[![DOI](https://img.shields.io/badge/DOI-10.1016%2Fj.comnet.2026.112223-1f6feb.svg)](https://doi.org/10.1016/j.comnet.2026.112223)
[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD%203--Clause-green.svg)](LICENSE.rst)
[![Python 3.8+](https://img.shields.io/badge/Python-3.8%2B-3776AB.svg)](requirements.txt)
[![Docker ready](https://img.shields.io/badge/Docker-ready-2496ED.svg)](docker-compose.yml)
[![Stars](https://img.shields.io/github/stars/zyw-286/HoneyGPT?style=social)](https://github.com/zyw-286/HoneyGPT/stargazers)

📄 **Paper:** *HoneyGPT: Breaking the trilemma in honeypots with large language models*, **Computer Networks**, Vol. 282, Art. 112223, 2026 · [DOI: 10.1016/j.comnet.2026.112223](https://doi.org/10.1016/j.comnet.2026.112223)

---

## ✨ Why HoneyGPT?

Classic honeypots force you to pick two of three:

| | Flexibility | Interaction depth | Deceptive realism |
|---|:---:|:---:|:---:|
| **Programmatic (e.g. Cowrie)** | ✅ scalable & controllable | ⚠️ fixed command logic | ⚠️ rigid, fingerprintable |
| **Real-system honeypots** | ❌ hard to customize | ✅ authentic | ✅ authentic, but risky at scale |
| **🍯 HoneyGPT** | ✅ | ✅ | ✅ |

HoneyGPT reframes terminal interaction as an **LLM-driven question–answer process** while keeping Cowrie as the protocol-facing substrate — so you get authentic, context-aware behavior *and* the safety and scalability of an emulated honeypot.

## 🔑 Highlights

- **Stateful deception** — tracks system state across a whole session, so `mkdir x` → `ls` → `cd x` stay consistent like a real shell.
- **Prompt Manager (the core contribution)** — turns each attacker command into a structured prompt and parses output, system-state changes, and an impact score.
- **Question Enhancement + Memory Pruning** — chain-of-thought strategies that keep long, noisy attacker sessions coherent while controlling context-window cost.
- **Hybrid deployment** — routes simple/deterministic commands to cached or emulated responses; only novel, high-value sequences hit the LLM, keeping cost and rate pressure low.
- **Validated in the wild** — deployed alongside Cowrie for **three months** of real attacker traffic (see [Field Results](#-field-results)).
- **Drop-in** — runs as a single Docker container on the familiar Cowrie SSH/Telnet ports.

## 📑 Table of Contents

- [Why HoneyGPT?](#-why-honeygpt)
- [Highlights](#-highlights)
- [How It Works](#-how-it-works)
- [Quick Start (Docker)](#-quick-start-docker)
- [Configuration](#-configuration)
- [Field Results](#-field-results)
- [Roadmap](#-roadmap)
- [Related Research](#-related-research)
- [Security Notice](#-security-notice)
- [Citation](#-citation)
- [License & Attribution](#-license--attribution)
- [Contact](#-contact)

## 🧠 How It Works

HoneyGPT has three components:

- **Terminal Protocol Proxy** — reuses Cowrie SSH/Telnet handling to receive attacker commands and return terminal responses.
- **Prompt Manager** — converts each command into a structured prompt, parses the model response, and maintains honeypot state across the session.
- **OpenAI-compatible model** — generates terminal output and state-analysis results from the prompt.

![HoneyGPT framework and prompt constitution](docs/figures/honeygpt-framework.jpg)
*HoneyGPT framework and prompt constitution (adapted from the Computer Networks paper).*

For the `i`-th interaction, the model is asked to produce three values: terminal output `A_i`, new system change `C_i`, and impact factor `F_i`. The prompt is built from six parts: attacker command `Q_i`, question-enhancement instructions, honeypot principles `P`, honeypot settings `S`, system state register `SR_i`, and interaction history `H_i`.

- **Question Enhancement** decomposes each command into three sub-tasks — produce terminal output, describe how the system state changes, and assign an impact score. State changes feed forward so later commands reflect prior actions.
- **Memory Pruning** decays each history record's impact score with a weaken factor; when the prompt nears the context limit, low-impact history is pruned while the system state register is retained.

![Prompt Manager workflow](docs/figures/prompt-manager-workflow.jpg)
*Prompt Manager workflow: prompt construction, response parsing, memory updating, and pruning.*

![Question Enhancement example](docs/figures/question-enhancement-example.jpg)
*Question Enhancement tracking terminal output, system changes, and impact factors across related commands.*

![HoneyGPT hybrid deployment strategy](docs/figures/hybrid-deployment-strategy.png)
*Hybrid deployment: cheap/deterministic commands are cached or emulated; novel sequences are handled by the LLM.*

## 🚀 Quick Start (Docker)

```bash
git clone https://github.com/zyw-286/HoneyGPT.git
cd HoneyGPT
cp .env.example .env
# Edit .env: set OPENAI_API_KEY, OPENAI_MODEL, and (optionally) an OpenAI-compatible OPENAI_BASE_URL.
docker compose up --build
```

The container listens on:

- **SSH honeypot:** `localhost:2222`
- **Telnet honeypot:** `localhost:2223`

Logs are bind-mounted by default:

| Path | Contents |
|---|---|
| `./var/json` | HoneyGPT JSON interaction logs |
| `./var/log/cowrie` | Cowrie native logs |
| `./var/lib/cowrie/tty` | Cowrie TTY replay logs |
| `./etc` | Cowrie config |

Override with `HONEYGPT_JSON_LOG_DIR`, `COWRIE_LOG_DIR`, `COWRIE_TTY_DIR`, and `HONEYGPT_ETC_DIR` in `.env`.

<details>
<summary>Legacy single-container <code>docker run</code> command</summary>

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

The image includes `share/cowrie/fs.pickle`. The old `docker cp fs.pickle ...` step is only needed to replace the default virtual filesystem. The image runs as UID/GID `1000:1000` (`cowrie`); make sure bind-mounted log directories are writable by that user.
</details>

## ⚙️ Configuration

HoneyGPT reads OpenAI-compatible API settings from environment variables:

| Variable | Description | Default |
|---|---|---|
| `OPENAI_API_KEY` | API key (keep it in local `.env`, never commit) | — |
| `OPENAI_MODEL` | Model name | — |
| `OPENAI_BASE_URL` | Leave empty for official OpenAI; set for a gateway/self-hosted endpoint | empty |
| `OPENAI_TIMEOUT` | Request timeout (s) — bounded so API failures don't stall sessions | `10` |

`.env.example` is a format template only. Set `dst_host` if you want JSON logs to report a fixed destination IP instead of auto-detecting from the host network.

## 📊 Field Results

In the paper's evaluation, HoneyGPT was assessed two ways:

- **Baseline replay** — replays Cowrie-captured attack sessions and compares HoneyGPT against Cowrie and real systems on deception, interaction level, and flexibility.
- **3-month live deployment** — HoneyGPT and Cowrie ran side by side against real attacker traffic.

Compared with Cowrie, HoneyGPT was able to:

- ✅ better satisfy attacker intent and sustain complex, multi-step command combinations;
- ✅ reduce rigid, fingerprintable honeypot behavior;
- ✅ surface additional ATT&CK-style attacker behaviors;
- ✅ stay cost-effective — with the hybrid strategy, only a small fraction of commands needed an LLM call.

> See the [paper](https://doi.org/10.1016/j.comnet.2026.112223) for full metrics, tables, and case studies.

## 🗺️ Roadmap

Contributions and ideas are welcome — open an [issue](https://github.com/zyw-286/HoneyGPT/issues) or a discussion.

- [ ] Release the sanitized ATT&CK-labeled attack request–response **dataset** (Hugging Face).
- [ ] Pluggable model backends (local / open-weight LLMs via OpenAI-compatible servers).
- [ ] Configurable persona & system-profile presets.
- [ ] Extended protocol coverage and ICS/PLC-oriented honeypot scenarios.
- [ ] Lightweight analytics dashboard for captured sessions.

## 🔬 Related Research

HoneyGPT is part of a broader line of work on **LLM/Agent security and AI-for-Security**:

- **HoneyGPT** — *Breaking the trilemma in honeypots with large language models*, Computer Networks 2026.
- **Next-Generation Honeypot Data Analysis** — *Unveiling Evolving Threats*, SRDS 2025 (CCF-B).
- **RAG/Agent resource-consumption attacks & runtime defense** — research on retrieval/agent abuse and lightweight runtime constraints (under submission).

## 🔒 Security Notice

This repository was reconstructed from the deployable Docker image; runtime logs, cached bytecode, local Docker metadata, and embedded credentials were removed before publication.

- **Never commit** `.env`, runtime logs, captured attacker files, private SSH host keys, or image archives. Rotate any key that was ever embedded in an image or runtime environment.
- **Do not** upload the publisher-formatted Computer Networks PDF unless the article license permits it — prefer linking the DOI or adding the accepted manuscript per journal policy.
- HoneyGPT is a **honeypot for security research**. Deploy only on infrastructure you are authorized to operate, and isolate it from production networks.

## 📚 Citation

If you use HoneyGPT in academic work, please cite:

```bibtex
@article{wang2026honeygpt,
  title   = {HoneyGPT: Breaking the trilemma in honeypots with large language models},
  author  = {Wang, Ziyang and You, Jianzhou and Wang, Haining and Yuan, Tianwei and Lv, Shichao and Wang, Yang and Sun, Limin},
  journal = {Computer Networks},
  volume  = {282},
  pages   = {112223},
  year    = {2026},
  doi     = {10.1016/j.comnet.2026.112223},
  url     = {https://doi.org/10.1016/j.comnet.2026.112223}
}
```

## 📜 License & Attribution

HoneyGPT is a derivative work of [Cowrie](https://github.com/cowrie/cowrie) and reuses its SSH/Telnet protocol handling, session management, and filesystem emulation.

Cowrie-derived components remain under the original Cowrie **BSD-3-Clause** terms; HoneyGPT-specific additions are released under the same BSD-3-Clause license for compatibility. See [LICENSE.rst](LICENSE.rst), [NOTICE](NOTICE), and [docs/LICENSE.rst](docs/LICENSE.rst).

This repository is **not** an official Cowrie release, and the Cowrie authors do not endorse HoneyGPT unless they have given explicit prior written permission.

## 📮 Contact

Questions, collaborations, or deployment notes are welcome via [GitHub Issues](https://github.com/zyw-286/HoneyGPT/issues) or email: **wangziyang2022@iie.ac.cn**. If HoneyGPT helps your research or product, a ⭐ helps others find it.
