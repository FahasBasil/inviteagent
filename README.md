# InviteAgent

AI-built premium digital wedding invitations for Kerala Muslim weddings.

## How it works

```
sites/<couple>/wedding.json   the couple's details + design choice
sites/<couple>/img, music     their artwork and song
kit/                          the shared page and design parts (see kit/README.md)
build.py                      combines the two into dist/<couple>/, ready for Netlify
```

## Make an invitation

1. Copy a folder in `sites/` and rename it, for example `sites/hiba-irfan`.
2. Edit only its `wedding.json`: names, parents, dates, venues, map links, song, images and `design`.
3. Build and preview:

```bash
python3 build.py hiba-irfan --serve
```

Open http://localhost:8000. Press Ctrl+C to stop.

4. To publish, drag the `dist/hiba-irfan` folder onto Netlify.

The page loads `wedding.json` with `fetch`, so it must be opened through a web server like this, not by double-clicking `index.html`.

## Sites

- `sites/abdulla-sahar`: crimson theme, whirling dervish intro, gold-dust cursor
- `sites/demo-emerald`: sample couple; emerald theme, palace-doors intro, rose-petals cursor
