# To-Do List

A local, no-build to-do list app. Tasks persist in the browser via
`localStorage` — no backend, no database, no dependencies.

## File structure

```
TODO_LIST/
├── index.html   # page structure (masthead, entry form, list, load screen)
├── style.css    # brutalist stationery-register design system
└── script.js    # all app logic (add / toggle / edit / delete / persist)
```

## Setup

1. Make sure all three files above sit in the **same folder**.
2. Open `index.html` with a local server rather than double-clicking it,
   so relative paths and any future fetch calls behave correctly:
   - **VS Code**: install the "Live Server" extension, right-click
     `index.html` → "Open with Live Server".
   - Or, from this folder in a terminal: `python -m http.server 5500`
     then visit `http://127.0.0.1:5500`.
3. Hard-refresh the page (`Ctrl+Shift+R`) after any CSS change — browsers
   aggressively cache stylesheets.

## How it works

- `script.js` keeps an in-memory `todos` array, mirrored to
  `localStorage` on every change (`saveTodo()`), and reloaded on page
  load so tasks survive a refresh.
- `renderTodos()` rebuilds the `<ul id="todo-list">` from that array
  every time something changes (add, toggle, delete, edit).
- Each task is `{ text, completed }`. There's no unique `id` per task
  yet — delete/edit rely on array index, which is fine as long as the
  list isn't re-ordered or filtered.

## Design system (style.css)

Direction: **brutalist stationery register** — thick black rules, zero
border-radius, zero shadow, one display face + one mono face.

| Token | Value | Use |
|---|---|---|
| `--paper` | `#EFE6D8` | card/sheet background |
| `--ink` | `#121110` | text, borders, masthead |
| `--ink-soft` | `#6B6558` | secondary text, placeholders |
| `--red` | `#D64545` | hover/delete accent only |
| `--font-display` | Archivo Black | masthead heading only |
| `--font-mono` | Space Mono | everything else |

Layout is CSS Grid throughout (`entry` row, each `li` row) with fixed
row heights (`--row-h: 60px`) specifically to prevent inputs or rows
from stretching unexpectedly — don't remove `min-width: 0` on
`#todo-input` or the `grid-template-columns` on `.entry` / `#todo-list li`.

## Load screen

`#load-screen` is a full-page overlay shown on boot with a text-mask
"Loading" animation, then faded out and removed once `script.js` calls
`renderTodos()` on load. See the bottom of `script.js` for the hide
logic and the `setTimeout` delay (currently 600ms, adjustable).

## Known limitations / next steps

- Tasks are keyed by array index — fine for now, but if you ever add
  sorting, filtering, or drag-reorder, switch to a stable `id` per
  task (e.g. `crypto.randomUUID()`) instead.
- The double-click-to-edit listener is bound per list item (`li`), not
  `document` — if you copy/paste code from an older version, make sure
  it wasn't accidentally bound to `document` instead, which causes
  listeners to pile up on every re-render.
- No build step, no bundler, no npm — just open and edit the three
  files directly.
