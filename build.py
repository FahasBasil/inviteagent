"""Build one couple's invitation into a folder ready to upload to Netlify.

    python3 build.py abdulla-sahar          # builds dist/abdulla-sahar/
    python3 build.py abdulla-sahar --serve  # builds, then serves it at http://localhost:8000

Reads sites/<name>/wedding.json, checks its "design" choices against the kit,
and copies only the parts that design needs.
"""
import json
import shutil
import sys
import http.server
import functools
from pathlib import Path

ROOT = Path(__file__).parent
KIT = ROOT / "kit"
DEFAULT_DESIGN = {"theme": "crimson", "intro": "dervish", "cursor": "gold-dust"}
PARTS = {"theme": ("themes", ".css"), "intro": ("intros", ".js"), "cursor": ("cursors", ".js")}


def options(kind):
    folder, ext = PARTS[kind]
    return sorted(p.stem for p in (KIT / folder).glob("*" + ext))


def build(name):
    site = ROOT / "sites" / name
    if not (site / "wedding.json").exists():
        sys.exit(f"No sites/{name}/wedding.json found.")
    data = json.loads((site / "wedding.json").read_text(encoding="utf-8"))
    design = {**DEFAULT_DESIGN, **data.get("design", {})}

    # check every design choice exists in the kit before building
    for kind, choice in design.items():
        if kind in PARTS and choice not in options(kind):
            sys.exit(f'Unknown {kind} "{choice}". Choose one of: {", ".join(options(kind))}')

    out = ROOT / "dist" / name
    if out.exists():
        shutil.rmtree(out)
    (out / "kit").mkdir(parents=True)

    shutil.copy(KIT / "base.html", out / "index.html")
    shutil.copy(KIT / "core.js", out / "kit" / "core.js")
    for kind, (folder, ext) in PARTS.items():
        (out / "kit" / folder).mkdir()
        shutil.copy(KIT / folder / (design[kind] + ext), out / "kit" / folder / (design[kind] + ext))

    # the couple's own files: details, artwork, song
    for item in site.iterdir():
        if item.is_dir():
            shutil.copytree(item, out / item.name)
        else:
            shutil.copy(item, out / item.name)

    print(f"Built dist/{name}  ({design['theme']} theme, {design['intro']} intro, {design['cursor']} cursor)")
    return out


def serve(folder, port=8000):
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(folder))
    print(f"Serving at http://localhost:{port}  (press Ctrl+C to stop)")
    http.server.ThreadingHTTPServer(("", port), handler).serve_forever()


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sites = sorted(p.name for p in (ROOT / "sites").iterdir() if p.is_dir())
        sys.exit("Usage: python3 build.py <site> [--serve]\nSites: " + ", ".join(sites))
    folder = build(sys.argv[1])
    if "--serve" in sys.argv:
        serve(folder)
