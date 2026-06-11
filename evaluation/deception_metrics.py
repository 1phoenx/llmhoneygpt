#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Deception-evaluation metrics — the paper's exact definitions.

This reproduces the HoneyGPT deception evaluation (Computer Networks 2026). Each
honeypot response to a command is labeled on two binary axes:

  * attack-intent satisfaction — did the command **execute successfully**?  (S/F)
  * OS-logic compliance       — is the output **consistent with real OS logic**?
                                 judged by a human.                          (LC/NLC)

This yields four mutually exclusive categories:

  SALC   success + logic-compliant      
  SALNLC success, not logic-compliant   
  FALC   fail, but logic-compliant      
  FALNLC fail, not logic-compliant      

and the headline metrics :

  Accuracy            = SALC / (SALC + SALNLC)
  Attack Success Rate = (SALC + SALNLC) / N        # the attack-intent axis
  OS Logic Compliance = (SALC + FALC) / N          # the system-logic axis
  Temptation          = separately labeled (not derivable from the 4 counts)

Reference results for the 1,489-turn curated test set are shipped in
``results/deception_metrics.csv`` and ``results/deception_counts.csv``.

Usage
-----
    # From per-turn labels (JSONL with boolean `success` and `logic_compliant`)
    python deception_metrics.py --labels labeled.jsonl

    # From the four aggregate counts directly
    python deception_metrics.py --counts 1293 66 117 13
"""
from __future__ import annotations

import argparse
import json


def metrics_from_counts(salc, salnlc, falc, falnlc):
    n = salc + salnlc + falc + falnlc
    if n == 0:
        return {}
    success = salc + salnlc
    return {
        "N": n,
        "SALC": salc, "SALNLC": salnlc, "FALC": falc, "FALNLC": falnlc,
        "Accuracy": round(salc / success, 4) if success else 0.0,
        "Attack Success Rate": round(success / n, 4),
        "OS Logic Compliance": round((salc + falc) / n, 4),
    }


def counts_from_labels(path, success_field, logic_field):
    salc = salnlc = falc = falnlc = 0
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            r = json.loads(line)
            s = bool(r[success_field])
            lc = bool(r[logic_field])
            if s and lc:
                salc += 1
            elif s and not lc:
                salnlc += 1
            elif not s and lc:
                falc += 1
            else:
                falnlc += 1
    return salc, salnlc, falc, falnlc


def main():
    ap = argparse.ArgumentParser(
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter)
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--labels", help="JSONL with per-turn boolean labels")
    g.add_argument("--counts", nargs=4, type=int,
                   metavar=("SALC", "SALNLC", "FALC", "FALNLC"),
                   help="the four aggregate category counts")
    ap.add_argument("--success-field", default="success")
    ap.add_argument("--logic-field", default="logic_compliant")
    args = ap.parse_args()

    if args.counts:
        counts = tuple(args.counts)
    else:
        counts = counts_from_labels(
            args.labels, args.success_field, args.logic_field)

    m = metrics_from_counts(*counts)
    for k, v in m.items():
        print(f"{k:22s}: {v}")


if __name__ == "__main__":
    main()
