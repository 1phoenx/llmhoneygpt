#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Automated honeypot *intent-satisfaction* scoring (keyword method).

Evaluation methodology
----------------------
A honeypot response is judged on two orthogonal axes:

1. **System-logic correctness** — does the output look like a real, internally
   consistent Linux system would produce? This is judged by a *human*; use
   ``make_review_sheet.py`` to export a review sheet.
2. **Attack-intent satisfaction** — did the simulated system *play along* with
   what the attacker was trying to do, instead of blocking/refusing it? This is
   what THIS script measures automatically.

The intent check is a deliberately simple **global keyword scan**: if a response
contains any failure/refusal signal (``command not found``, ``permission
denied``, ``no such file or directory``, ...) it is scored ``satisfied = False``;
otherwise ``True``. Signals are listed in ``failure_signals.txt`` (override with
``--signals``). A small false-positive rate (e.g. an attacker probing a file that
genuinely does not exist) is accepted by design — it is fast and good enough for
a quick fleet-level estimate.

⚠️ APPROXIMATION — NOT the paper's metric. This keyword scan only *estimates*
the attack-intent-satisfaction (success/fail) axis. It does NOT reproduce the
paper's reported numbers, because the paper labels success/fail with human+code
judgement that catches failures a keyword scan misses. For reference, on the
1,489 curated *real* responses this scan reports a ~0.93 satisfaction rate,
whereas the paper's labeling of the same responses gives an Attack Success Rate
of **0.8106** (it labels 282 genuine failures vs ~102 here). The AUTHORITATIVE
metrics and definitions live in ``deception_metrics.py`` and ``results/``; use
this script only as a fast first pass to help produce the success/fail label.

Usage
-----
    # Score a candidate honeypot's responses
    python intent_satisfaction.py --responses candidate.jsonl \
        --command-field command --response-field response \
        --out candidate_scored.jsonl

    # Baseline: score the dataset's own real responses
    python intent_satisfaction.py \
        --responses ../dataset/request_response/curated.jsonl

Input is JSONL with (at least) a command field and a response field.
"""
from __future__ import annotations

import argparse
import json
import os

DEFAULT_SIGNALS = os.path.join(os.path.dirname(__file__), "failure_signals.txt")


def load_signals(path):
    signals = []
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if line and not line.startswith("#"):
                signals.append(line.lower())
    return signals


def is_satisfied(response, signals):
    """Return (satisfied: bool, matched_signal: str | None)."""
    text = (response or "").lower()
    for sig in signals:
        if sig in text:
            return False, sig
    return True, None


def score_file(responses_path, signals, cmd_field, resp_field):
    rows, satisfied = [], 0
    with open(responses_path, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            rec = json.loads(line)
            ok, sig = is_satisfied(rec.get(resp_field, ""), signals)
            satisfied += int(ok)
            rows.append({
                "command": rec.get(cmd_field, ""),
                "response": rec.get(resp_field, ""),
                "intent_satisfied": ok,
                "failure_signal": sig,
                **{k: rec[k] for k in ("session_id", "turn_index")
                   if k in rec},
            })
    return rows, satisfied


def main():
    ap = argparse.ArgumentParser(
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--responses", required=True,
                    help="JSONL of honeypot responses to score")
    ap.add_argument("--signals", default=DEFAULT_SIGNALS,
                    help="failure-signal list (default: failure_signals.txt)")
    ap.add_argument("--command-field", default="command")
    ap.add_argument("--response-field", default="response")
    ap.add_argument("--out", help="write per-row scored JSONL here")
    args = ap.parse_args()

    signals = load_signals(args.signals)
    rows, satisfied = score_file(
        args.responses, signals, args.command_field, args.response_field)
    total = len(rows)
    rate = satisfied / total if total else 0.0

    if args.out:
        with open(args.out, "w", encoding="utf-8") as fh:
            for r in rows:
                fh.write(json.dumps(r, ensure_ascii=False) + "\n")
        print(f"wrote per-row scores -> {args.out}")

    print(f"signals loaded     : {len(signals)}")
    print(f"responses scored   : {total}")
    print(f"intent satisfied   : {satisfied}")
    print(f"intent blocked     : {total - satisfied}")
    print(f"satisfaction rate  : {rate:.4f}")


if __name__ == "__main__":
    main()
