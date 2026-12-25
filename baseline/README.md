# HoneyGPT 基线与本机复现

[作者原始代码](https://github.com/zyw-286/HoneyGPT/tree/55b3e7396382f8d191d447db9b1b59b02c735d8f) · [本仓库原始基线](https://github.com/1phoenx/llmhoneygpt/tree/55b3e7396382f8d191d447db9b1b59b02c735d8f)

Wang 等，HoneyGPT: Breaking the trilemma in honeypots with large language models，Computer Networks 282 (2026), 112223。[期刊版](https://doi.org/10.1016/j.comnet.2026.112223) · [BibTeX](HoneyGPT.bib) · [预印本](https://arxiv.org/abs/2406.01882) · [PDF](https://arxiv.org/pdf/2406.01882)

预印本与期刊版标题不同。预印本页面列出 arXiv 非独占分发许可，仓库提供下载方式。以下命令在仓库根目录执行。若校验失败，请检查 arXiv 版本变化。

```sh
curl -fL https://arxiv.org/pdf/2406.01882 -o baseline/HoneyGPT-arXiv-2406.01882.pdf
echo "8b6ca00c48b31ffbff55ac07275779a51acb4cd8f8f8ac4e78cb0dd54cb2588c  baseline/HoneyGPT-arXiv-2406.01882.pdf" | shasum -a 256 -c -
```

## macOS 本地检查

Apple Silicon，Python 3.8.10。仅限隔离实验。依赖版本较旧，请勿对公网开放。首次在新目录安装时使用以下命令。

```sh
python3.8 -m venv ../.honey-env
uv pip install --python ../.honey-env/bin/python -r baseline/macos.txt
mkdir -p var/run var/json var/log/cowrie var/lib/cowrie/tty
cp -n baseline/loopback.cfg etc/cowrie.cfg
```

每次运行检查只需执行

```sh
PYTHONPATH=src ../.honey-env/bin/python baseline/check.py
```

脚本检查 uname 缓存、模拟模型返回的 JSON 解析、127.0.0.1:22222 的 SSH 标识，随后关闭服务。真实模型质量及论文统计指标需另行验证。测试不需要 API 密钥。

与基线的差异包括修复示例文本损坏的 UTF-8、兼容单层包装的缓存记录、使用 Python 字节构造代替 Twisted 私有接口。本机依赖单独记录，原版 requirements.txt 保留。以上修复应作为后续实验的共同基础。

## 本机离线 SSH 会话测试

在仓库根目录执行 `bash baseline/offline.sh`。需要 sshpass 和 OpenSSH。脚本禁用模型 API 环境变量，使用本机回环配置，登录测试终端并核验缓存命令 uname 返回 Linux，随后关闭服务。运行记录在 var/run/offline.log 和 var/run/offline.out，交互事件在 var/json。仅用于本机验证，不对外开放。
