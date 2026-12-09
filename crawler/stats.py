"""Keep docs/stats.json, a daily time series of the catalog size and releases, per forge and per developer."""
import argparse
import json
import logging
import subprocess
import sys
from collections import Counter
from pathlib import Path

from model import version_key

ROOT = Path(__file__).resolve().parent.parent
CATALOG = ROOT / "docs" / "catalog.json"
OUTPUT = ROOT / "docs" / "stats.json"

log = logging.getLogger("stats")


def forge_owner(forge):
    # Older catalogs have no "repo" field; community forge ids are the GitHub owner.
    repo = forge.get("repo") or forge["id"]
    return repo.split("/")[0].lower()


def snapshot(catalog):
    forges = {f["id"]: f for f in catalog.get("forges") or []}
    # Keep only variants a forge serves; a malformed one must not stop the count.
    apps = [{**a, "variants": [v for v in a.get("variants") or [] if v.get("forges")]}
            for a in catalog.get("apps") or []]
    apps = [a for a in apps if a["variants"]]
    total, own, primary, developers = Counter(), Counter(), Counter(), Counter()
    for app in apps:
        for v in app["variants"]:
            developers[v.get("developer") or "unknown"] += 1
            # The site lists a variant under its first forge only.
            primary[v["forges"][0]] += 1
            for fid in v["forges"]:
                total[fid] += 1
                forge = forges.get(fid, {"id": fid})
                # A fork of NethForge republishes other people's apps; only count the owner's own work.
                if forge.get("kind") in ("official", "nethforge") or \
                        (v.get("developer") or "").lower() == forge_owner(forge):
                    own[fid] += 1
    official = sum(1 for a in apps if a.get("official"))
    return {
        "date": catalog["generated_at"][:10],
        "apps": len(apps),
        "variants": sum(len(a["variants"]) for a in apps),
        "official": official,
        "community": len(apps) - official,
        "forges": {fid: {"total": total[fid], "own": own[fid], "primary": primary[fid]} for fid in sorted(total)},
        "developers": dict(sorted(developers.items(), key=lambda d: d[0].lower())),
    }


def releases(stats, catalog, date):
    """Count the tags first seen on this date, as [releases, testing releases] per developer."""
    found = {}
    for app in catalog.get("apps") or []:
        for v in app.get("variants") or []:
            key = f'{v.get("developer") or "unknown"}/{app["id"]}'
            # A new module brings its whole tag history; that is an arrival, not a release.
            if not v.get("forges") or stats["first_seen"][key] >= date:
                continue
            tags = stats["tags"][key]
            known = [version_key(t) for t, d in tags.items() if d < date]
            for t in v.get("versions") or []:
                # The catalog keeps only the newest tags, so an old one can come back into view;
                # only a tag newer than all known ones is a release.
                if tags.get(t["tag"]) == date and (not known or version_key(t["tag"]) > max(known)):
                    # Keyed by module and tag, so two variants listing the same tag count it once.
                    found[(key, t["tag"])] = bool(t.get("testing"))
    developers = {}
    for (key, _), testing in found.items():
        n = developers.setdefault(key.split("/", 1)[0], [0, 0])
        n[0] += 1
        n[1] += testing
    return dict(sorted(developers.items(), key=lambda d: d[0].lower()))


def merge(stats, catalog):
    point = snapshot(catalog)
    date = point["date"]
    # The first day of tag tracking only records the existing tags, or all of them would look new.
    # Later runs on that same day must not count them either.
    counting = "tags_since" in stats and date > stats["tags_since"]
    stats.setdefault("tags_since", date)
    stats.setdefault("tags", {})
    # Keyed by developer and app: the same software from a second developer is a new module.
    # The same tag on two forges is one release, so tags share that key.
    for app in catalog.get("apps") or []:
        for v in app.get("variants") or []:
            key = f'{v.get("developer") or "unknown"}/{app["id"]}'
            stats["first_seen"].setdefault(key, date)
            tags = stats["tags"].setdefault(key, {})
            for t in v.get("versions") or []:
                tags.setdefault(t["tag"], date)
    if counting:
        if released := releases(stats, catalog, date):
            point["releases"] = released
    points = [p for p in stats["points"] if p["date"] != date]
    points.append(point)
    stats["points"] = sorted(points, key=lambda p: p["date"])
    stats["generated_at"] = catalog["generated_at"]
    return stats


def git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, check=True, capture_output=True, text=True).stdout


def backfill():
    stats = {"generated_at": None, "points": [], "first_seen": {}, "tags": {}}
    shas = git("log", "--reverse", "--format=%H", "--", "docs/catalog.json").split()
    for sha in shas:
        try:
            catalog = json.loads(git("show", f"{sha}:docs/catalog.json"))
        except (subprocess.CalledProcessError, json.JSONDecodeError) as e:
            log.warning("skip %s: %s", sha[:7], e)
            continue
        # Old catalogs had other shapes; one odd commit must not stop the rebuild.
        try:
            merge(stats, catalog)
        except (KeyError, IndexError, TypeError, AttributeError) as e:
            log.warning("skip %s: unexpected catalog shape (%r)", sha[:7], e)
    log.info("backfilled %d days from %d commits", len(stats["points"]), len(shas))
    return stats


def dump(stats):
    # One point per line keeps the file small and the daily git diff readable.
    lines = [json.dumps(p, ensure_ascii=False, separators=(",", ":")) for p in stats["points"]]
    tags = [f'{json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False, separators=(",", ":"))}'
            for k, v in sorted(stats.get("tags", {}).items())]
    return ("{\n"
            f' "generated_at": {json.dumps(stats["generated_at"])},\n'
            f' "tags_since": {json.dumps(stats.get("tags_since"))},\n'
            ' "points": [\n  ' + ",\n  ".join(lines) + "\n ],\n"
            f' "first_seen": {json.dumps(dict(sorted(stats["first_seen"].items())), ensure_ascii=False, indent=1)},\n'
            ' "tags": {\n  ' + ",\n  ".join(tags) + "\n }\n"
            "}\n")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--backfill", action="store_true", help="rebuild from the git history of catalog.json")
    parser.add_argument("--catalog", type=Path, default=CATALOG)
    parser.add_argument("--output", type=Path, default=OUTPUT)
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")

    if args.backfill:
        stats = backfill()
    else:
        stats = json.loads(args.output.read_text()) if args.output.exists() \
            else {"generated_at": None, "points": [], "first_seen": {}, "tags": {}}
    merge(stats, json.loads(args.catalog.read_text()))
    args.output.write_text(dump(stats))
    log.info("wrote %d points to %s", len(stats["points"]), args.output)
    return 0


if __name__ == "__main__":
    sys.exit(main())
