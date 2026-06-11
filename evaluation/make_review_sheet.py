#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Export a manual review sheet for honeypot *system-logic* judging.

System-logic correctness (does the response look like a real, self-consistent
Linux system?) is judged by a human. This script builds a CSV that pairs each
command with the dataset's real ground-truth response and, optionally, a
candidate honeypot's response, pre-fills the automated intent-satisfaction
column, and leaves a blank ``system_logic_ok`` column for the reviewer.

Usage
-----
    # Review the dataset's own responses
    python make_review_sheet.py \
        --truth ../dataset/request_response/curated.jsonl \
        --out review_curated.csv

    # Compare a candidate honeypot against the ground truth
    python make_review_sheet.py \
        --truth ../dataset/request_response/curated.jsonl \
        --candidate candidate.jsonl \
        --out review_candidate.csv

Candidate rows are joined to the ground truth on (session_id, turn_index) when
both are present, otherwise on the exact command string.
"""
from __future__ import annotations

import argparse
import csv
import json
import os

from intent_satisfaction import DEFAULT_SIGNALS, is_satisfied, load_signals


def read_jsonl(path):
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if line:
                yield json.loads(line)


def key_of(rec):
    if "session_id" in rec and "turn_index" in rec:
        return ("st", rec["session_id"], rec["turn_index"])
    return ("cmd", rec.get("command", ""))


def main():
    ap = argparse.ArgumentParser(
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--truth", required=True,
                    help="ground-truth request_response JSONL")
    ap.add_argument("--candidate",
                    help="candidate honeypot responses JSONL (optional)")
    ap.add_argument("--signals", default=DEFAULT_SIGNALS)
    ap.add_argument("--response-field", default="response")
    ap.add_argument("--out", required=True, help="output CSV path")
    args = ap.parse_args()

    signals = load_signals(args.signals)

    cand = {}
    if args.candidate:
        for rec in read_jsonl(args.candidate):
            cand[key_of(rec)] = rec.get(args.response_field, "")

    fields = ["session_id", "turn_index", "command", "ground_truth_response"]
    if args.candidate:
        fields += ["candidate_response"]
    fields += ["intent_satisfied_auto", "system_logic_ok", "notes"]

    n = 0
    with open(args.out, "w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=fields)
        w.writeheader()
        for rec in read_jsonl(args.truth):
            truth_resp = rec.get(args.response_field, "")
            row = {
                "session_id": rec.get("session_id", ""),
                "turn_index": rec.get("turn_index", ""),
                "command": rec.get("command", ""),
                "ground_truth_response": truth_resp,
                "system_logic_ok": "",   # human fills: y / n
                "notes": "",
            }
            # the response whose intent we auto-score: candidate if present,
            # otherwise the ground-truth response itself
            scored_resp = truth_resp
            if args.candidate:
                cresp = cand.get(key_of(rec), "")
                row["candidate_response"] = cresp
                scored_resp = cresp
            ok, _ = is_satisfied(scored_resp, signals)
            row["intent_satisfied_auto"] = "y" if ok else "n"
            w.writerow(row)
            n += 1

    print(f"wrote {n} review rows -> {args.out}")
    if args.candidate:
        missing = sum(1 for rec in read_jsonl(args.truth)
                      if key_of(rec) not in cand)
        if missing:
            print(f"note: {missing} ground-truth turns had no candidate match "
                  f"(blank candidate_response)")


if __name__ == "__main__":
    main()
