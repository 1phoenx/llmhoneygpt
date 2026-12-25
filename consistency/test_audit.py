import json
import unittest
from pathlib import Path
from audit import audit, prompts


class Check(unittest.TestCase):
    def setUp(self):
        self.data = json.loads(Path(__file__).with_name("demo.json").read_text())

    def test_realistic_terminal(self):
        text = "\033[4hroot@svr04:~# uname\r\nLinux\r\nroot@ubuntu:~#Connection to localhost closed."
        result = audit(prompts(text))
        self.assertEqual(result["checked"], 1)
        issue, = result["conflicts"]
        self.assertEqual((issue["reference_line"], issue["line"]), (1, 3))
        self.assertNotIn("uname", json.dumps(result))

    def test_directory_change(self):
        self.assertEqual(audit(prompts("u@A:~$ cd demo\nu@a:~/demo$ "))["consistency"], 1)

    def test_insufficient_data(self):
        for text in ["Linux", "root@a:~# "]:
            self.assertIsNone(audit(prompts(text))["consistency"])

    def test_snapshot(self):
        result = audit(self.data["events"], self.data)
        self.assertEqual([x["row"] for x in result["conflicts"]], [3, 5])
        self.assertEqual([x["row"] for x in result["unknown"]], [6])
        self.assertEqual(result["consistency"], 3/5)

    def test_duplicate_policy(self):
        self.data["policies"] *= 2
        with self.assertRaises(ValueError):
            audit([], self.data)

    def test_bad_value(self):
        with self.assertRaises(ValueError):
            audit([{"kind":"reachable","value":"false"}], self.data)
