"""Run from project root with PYTHONPATH=src."""
import os
import socket
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from unittest.mock import Mock

os.environ.pop("OPENAI_API_KEY", None)
from cowrie.shell.honeygpt4_test import ChatSystem

chat = ChatSystem()
assert chat.inter_with_GPT("uname").startswith("Linux\n")
print("Cached uname OK")
with tempfile.TemporaryDirectory() as tmp:
    os.environ["HONEYGPT_JSON_LOG_DIR"] = tmp
    chat.client = Mock()
    reply = Mock()
    reply.message.content = '{"terminal_output":"echo trial\\ntrial","new_system_change":"None","Vi":0}'
    chat.client.chat.completions.create.return_value.choices = [reply]
    assert chat.inter_with_GPT("echo trial") == "trial"
    chat.client.chat.completions.create.assert_called_once()
    print("Mock model OK")
    if Path("etc/cowrie.cfg").read_bytes() != Path("baseline/loopback.cfg").read_bytes():
        sys.exit("Expected loopback configuration")
    server = subprocess.Popen([sys.executable, str(Path(sys.executable).with_name("twistd")), "-n", "--pidfile=", "cowrie"])
    try:
        for _ in range(80):
            if server.poll() is not None:
                sys.exit("Cowrie exited early")
            try:
                with socket.create_connection(("127.0.0.1", 22222), timeout=2) as conn:
                    assert conn.recv(256).startswith(b"SSH-2.0-")
                print("SSH banner OK")
                break
            except ConnectionRefusedError:
                time.sleep(0.1)
        else:
            sys.exit("No SSH listener")
    finally:
        server.terminate()
        server.wait(timeout=5)
