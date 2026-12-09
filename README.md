# InviteAgent

AI-built premium digital wedding invitations for Kerala Muslim weddings.

## Structure

- `sites/` — finished invitation websites, one folder per couple
- `kit/` — reusable design parts (intros, cursors, themes), coming in task 4

## Sites

- `sites/abdulla-sahar` — crimson theme, whirling dervish intro, gold-dust cursor

## Make a new invitation

Every couple's details live in `wedding.json` inside their site folder: names, parents, dates, venues, map links, song and images. Copy a site folder, edit only `wedding.json`, and the whole page updates.

## Run a site locally

```bash
cd sites/abdulla-sahar
python3 -m http.server 8000
```

Then open http://localhost:8000

The page loads `wedding.json` with `fetch`, so it must be opened through a web server like this, not by double-clicking `index.html`.
