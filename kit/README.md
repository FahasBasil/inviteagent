# The design kit

Every invitation = one page skeleton + three swappable parts, chosen in the couple's `wedding.json`:

```json
"design": { "theme": "crimson", "intro": "dervish", "cursor": "gold-dust" }
```

| Part | Folder | Options |
| --- | --- | --- |
| Theme (colours) | `themes/` | `crimson`, `emerald` |
| Intro (opening screen) | `intros/` | `dervish`, `palace-doors` |
| Cursor effect | `cursors/` | `gold-dust`, `rose-petals` |

2 × 2 × 2 = 8 combinations today.

## Files

- `base.html` — the page skeleton: hero, invitation card, date, countdown, families, venues, photos, RSVP. Every colour comes from theme variables.
- `core.js` — reads `wedding.json`, loads the chosen parts, fills in all the details, runs the shared features.

## Adding a new part

**Theme:** copy `themes/crimson.css` to `themes/<name>.css` and change the colour values. Keep every variable name.

**Intro:** add `intros/<name>.js` that registers:

```js
Kit.intros['<name>'] = {
  css: `...`,                 // styles for #intro and its contents
  html: () => `...`,          // must contain a button with id="open"
  open(el) { return 1500; },  // play the opening animation, return its length in ms
  reset(el) {}                // undo it (for "Replay intro")
};
```

**Cursor:** add `cursors/<name>.js` that registers `Kit.cursors['<name>'] = { css, init(FX), burst(FX, x, y, n) }`. `FX.add(particle)` draws anything with a `step(ctx)` method that returns `false` when finished.

Then use the new name in a couple's `wedding.json` and run `python3 build.py <site>`.
