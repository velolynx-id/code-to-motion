#!/usr/bin/env python3
"""Token-efficient query CLI for code-to-motion's 6-site pattern & styling index."""

from __future__ import annotations

import argparse
from collections import Counter
import json
import pathlib
import sys
from typing import Any

DEFAULT_INDEX = pathlib.Path(__file__).resolve().parent.parent / "references" / "motion-pattern-index.json"


def load_index(path: pathlib.Path) -> dict[str, Any]:
    if not path.exists():
        print(f"ERROR: Pattern index not found: {path}", file=sys.stderr)
        sys.exit(2)
    return json.loads(path.read_text(encoding="utf-8"))


def score_item(item: dict[str, Any], terms: list[str]) -> int:
    hay_primary = " ".join(
        [
            item.get("slug", ""),
            item.get("title", ""),
            item.get("commonName", ""),
            item.get("category", ""),
            " ".join(item.get("tags", [])),
        ]
    ).lower()
    hay_secondary = " ".join(
        [
            item.get("look", ""),
            item.get("motion", ""),
            item.get("remotionMapping", ""),
            json.dumps(item.get("stylingTokens", {})),
            json.dumps(item.get("physics", {})),
        ]
    ).lower()
    score = 0
    for term in terms:
        if term in hay_primary:
            score += 4
        elif term in hay_secondary:
            score += 1
    return score


def print_stats(data: dict[str, Any]) -> None:
    items = data.get("items", [])
    by_source = Counter(i.get("source", "unknown") for i in items)
    by_cat = Counter(i.get("category", "uncategorized") for i in items)
    by_rt = Counter(i.get("runtime", "n/a") for i in items)
    print(f"Total indexed patterns: {len(items)}")
    print("Sources:", dict(by_source))
    print("Categories:", dict(by_cat))
    print("Runtimes:", dict(by_rt))
    if "benchmarks" in data:
        bm = data["benchmarks"]
        print("Top Cubic-Beziers:", bm.get("topCubicBeziers", [])[:6])
        print("Feature Rates:", bm.get("featureRates", {}))


def print_styling_tokens(data: dict[str, Any]) -> None:
    bm = data.get("benchmarks", {})
    print("=== Empirical Styling & Physics Benchmarks ===")
    print("Surface Tone Split:", bm.get("surfaceToneCounts", {}))
    print("Top Background Hexes:", bm.get("topBackgroundHexes", []))
    print("Top Box-Shadows:", bm.get("topBoxShadows", []))
    print("Top Hairline Borders:", bm.get("topHairlineBorders", []))
    print("Top Radii:", bm.get("topRadii", []))
    print("Top Cubic-Beziers:", bm.get("topCubicBeziers", []))
    print("Top 3D Transforms:", bm.get("top3DTransforms", []))
    print("Top WebGL Signals:", bm.get("topWebGLSignals", []))
    print("Site-Specific Styling Summaries:")
    for site, note in (data.get("siteSummaries") or {}).items():
        print(f"- {site}: {note}")


def print_detail(data: dict[str, Any], slug: str) -> int:
    items = data.get("items", [])
    match = next((i for i in items if i.get("slug") == slug), None)
    if not match:
        print(f"Not found: {slug}", file=sys.stderr)
        return 1
    print(json.dumps(match, indent=2, ensure_ascii=False))
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Search code-to-motion 6-site motion & styling index.")
    parser.add_argument("--index", type=pathlib.Path, default=DEFAULT_INDEX)
    parser.add_argument("--stats", action="store_true", help="Print catalog counts and top benchmarks")
    parser.add_argument("--styling-tokens", action="store_true", help="Print empirical CSS/shadow/shader tokens")
    parser.add_argument("--query", "-q", type=str, default="", help="Keyword query")
    parser.add_argument("--source", type=str, default="", help="Filter source substring (subframe, scrolltide, vanta, 60fps, reelfolio, motionin)")
    parser.add_argument("--category", type=str, default="", help="Filter category substring")
    parser.add_argument("--runtime", type=str, default="", help="Filter runtime (react, motion, webgl, css, video-ref)")
    parser.add_argument("--detail", type=str, default="", help="Show full JSON record for one slug")
    parser.add_argument("--limit", type=int, default=8)
    args = parser.parse_args()

    data = load_index(args.index)

    if args.stats:
        print_stats(data)
        return 0
    if args.styling_tokens:
        print_styling_tokens(data)
        return 0
    if args.detail:
        return print_detail(data, args.detail)

    items = data.get("items", [])
    if args.source:
        s = args.source.lower()
        items = [i for i in items if s in i.get("source", "").lower()]
    if args.category:
        c = args.category.lower()
        items = [i for i in items if c in i.get("category", "").lower()]
    if args.runtime:
        r = args.runtime.lower()
        items = [i for i in items if r == i.get("runtime", "").lower()]

    if args.query:
        terms = [t.strip().lower() for t in args.query.split() if t.strip()]
        scored = [(score_item(i, terms), i) for i in items]
        scored = [pair for pair in scored if pair[0] > 0]
        scored.sort(key=lambda pair: (-pair[0], pair[1].get("slug", "")))
        selected = [pair[1] for pair in scored[: max(1, args.limit)]]
    else:
        selected = items[: max(1, args.limit)]

    print(f"Matches: {len(selected)} (filtered pool={len(items)})")
    for it in selected:
        st = it.get("stylingTokens") or {}
        ph = it.get("physics") or {}
        hexes = ",".join((st.get("hexColors") or [])[:3])
        bez = ",".join((ph.get("cubicBeziers") or [])[:1])
        gl = ",".join((ph.get("webglSignals") or [])[:2])
        meta = " | ".join(x for x in [it.get("source", ""), it.get("runtime", ""), hexes, bez, gl] if x)
        print(f"- {it.get('slug')} [{it.get('commonName') or it.get('title')}] ({meta})")
        if it.get("remotionMapping"):
            print(f"  Remotion: {it['remotionMapping']}")
        if it.get("motion"):
            print(f"  Motion: {it['motion'][:150]}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
