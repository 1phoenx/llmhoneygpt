"""Read-only consistency checks for offline HoneyGPT observations."""
import argparse
import json
import re
from ipaddress import ip_address
from pathlib import Path

PROMPT = re.compile(r"^[\w.-]+@([\w.-]+):[^\r\n]*?[#$](?= |$|Connection to )")
ANSI = re.compile(r"\x1b\[[0-9;?]*[a-zA-Z]")


def prompts(text):
    """Single-session offline.out only. Never export commands or login fields."""
    for line, raw in enumerate(text.splitlines(), 1):
        match = PROMPT.match(ANSI.sub("", raw))
        if match:
            yield {"kind": "hostname", "value": match[1], "line": line}


def audit(events, topology=None):
    """Compare one immutable snapshot. Unspecified policies are unknown."""
    nodes = topology["nodes"] if topology else {}
    rules = {}
    for edge in topology["policies"] if topology else []:
        pair = edge["from"], edge["to"]
        if not all(n in nodes for n in pair) or type(edge["allowed"]) is not bool:
            raise ValueError("Invalid directed policy")
        if pair in rules:
            raise ValueError("Duplicate directed policy")
        rules[pair] = edge["allowed"]
    known = {}
    for name, node in nodes.items():
        addr = ip_address(node["ip"])
        if addr in known:
            raise ValueError("Duplicate node IP in single-address topology")
        known[addr] = name

    issues, unknown, seen = [], [], {}
    total = 0
    for total, event in enumerate(events, 1):
        kind, value = event["kind"], event["value"]
        source = event.get("source")
        target = event.get("target", source)
        evidence = {"row": total, "kind": kind, "source": source, "target": target}
        if "line" in event:
            evidence["line"] = event["line"]
        if kind == "hostname":
            if not isinstance(value, str) or not re.fullmatch(r"[\w.-]+", value):
                raise ValueError("Invalid hostname")
            value = value.lower()
        elif kind == "address":
            value = str(ip_address(value))
        elif kind != "reachable" or type(value) is not bool:
            raise ValueError("Invalid observation")
        if topology is None:
            if kind != "hostname":
                raise ValueError("Network checks require a topology")
            if source not in seen:
                seen[source] = value, event["line"]
                continue
            expected, line = seen[source]
            evidence["reference_line"] = line
        elif source not in nodes or target not in nodes:
            expected = None
        elif kind == "reachable":
            expected = rules.get((source, target))
        elif kind == "address":
            expected = str(ip_address(nodes[target]["ip"]))
        else:
            expected = nodes[target]["hostname"].lower()
        if expected is None:
            unknown.append(evidence)
        elif expected != value:
            issues.append(dict(evidence, expected=expected, observed=value))
    checked = total - len(unknown) - len(seen)
    return {"total": total, "references": len(seen), "checked": checked, "unknown": unknown,
            "conflicts": issues, "consistency": (checked-len(issues))/checked if checked else None}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path, help="offline.out or snapshot JSON")
    args = parser.parse_args()
    data = args.file.read_text(encoding="utf-8")
    if args.file.suffix == ".json":
        snapshot = json.loads(data)
        result = audit(snapshot["events"], snapshot)
    else:
        result = audit(prompts(data))
    print(json.dumps(result, indent=2, ensure_ascii=False))
