# Design direction — HORIZON

Approved 2026-11-10. This supersedes the light/dark token pair and the
Rajdhani/Inter type pairing that preceded it.

Mocks that established it:

- Palette and light model — <https://claude.ai/artifact/CRo2vVXZNuH1R9HxXNMZFD>
- The content architecture it carries — <https://claude.ai/artifact/KPWpZyPG8zWTJEbz2EYZPM>

---

## The idea

One light source, sitting low.

The reference the owner chose is not "blue with gold accents". Every colour in
it is explained by where it sits relative to a single sun near the horizon:
night at the zenith, royal blue in the mid-sky, warm amber only where the light
actually reaches. The clouds are not gold — they are lit from underneath.

The site is built as **altitude**:

| Zone | Ground | Why |
| --- | --- | --- |
| Nav, page top, footer | `--vn-paper` `#030a33` | the zenith — saturated navy, not near-black |
| Standard reading band | `--vn-paper-2` `#08164f` | the sky you read against |
| Recessed / high band | `#12254d` | thinner, colder air |
| Elevated card | `--vn-surface-rgb` `#0f2268` | nearer the light |
| Hero and closer | gradient to warm | the horizon itself |

The page opens at sunrise and closes at sunrise.

## Rules that are not negotiable

1. **Dark only.** There is no light mode. The concept is a night sky with one
   light in it, and there is no honest light-mode version of that. The
   `html[data-theme='dark']` block and the theme toggle are gone.
2. **Warm light never carries small text.** Gold and ember appear as blooms,
   horizon rules and glows — places where nothing has to be read. Every reading
   surface stays cold navy. The single exception is gold at label size, which is
   measured below and clears comfortably.
3. **`--vn-ember` is glow-only.** It fails as text on every ground in this
   system. It is marked that way in `index.css` so nobody reaches for it later.
4. **Headings are never bold.** `--vn-display-weight: 300`. Unchanged, and still
   the owner's explicit call.

## The horizon rule

The signature device. Where a band ends, a 1px gold line with warmth bleeding
upward off it, replacing the flat grey hairline at major boundaries. Class
`.vn-horizon`. Used at boundaries that matter, not every section — if it appears
more than three times on a page it has stopped meaning anything.

## Type

| Role | Face | Weight |
| --- | --- | --- |
| Display — h1–h4, wordmark | Archivo | 300 |
| Body — running text | Archivo | 400 |
| Label — nav, buttons, eyebrows, kickers, numerals | Martian Mono | 400, uppercase, tracked |

Archivo stays at its **drawn width**. An expanded axis at headline size reads as
type that has been pulled, which is the one thing it must not do — this was
tested and rejected. There is no `font-stretch` anywhere in this system.

The personality lives in the tracked mono labels, not in a stretched display
face.

## The action colour, and why it had to move

`--vn-teal` was used **both** as text (63 sites) and as a solid fill (18 sites).
On a dark ground those need opposite values: text wants light, a fill with a
white label wants dark. One token cannot do both.

Resolved by splitting:

- `--vn-teal` → `#6c96ff`. The action colour as **text**, lifted for a dark
  ground. 6.4:1 on `--vn-paper-2`. All 63 text sites become correct with no edit.
- `--vn-teal-fill` → `#2854e6`. The action colour as a **solid fill**. White
  label on it is 6.0:1. Every `background: var(--vn-teal)` was converted.

Teal still means clickable. It is simply the lit version now, because the ground
is dark.

## Contrast — measured, not estimated

2026-11-14: the grounds moved from near-black to a saturated navy (the sky is
blue, not black). Every ratio below was re-measured; all still clear AA.

Recomputed for this palette. AA floor is 4.5:1 for body, 3:1 for large text.

| Foreground | On `--vn-paper` `#030a33` | On `--vn-paper-2` `#08164f` | On surface `#0f2268` |
| --- | --- | --- | --- |
| `--vn-ink` `#f3f6ff` | **17.7** | **15.7** | **13.4** |
| `--vn-muted` `#8697c4` | **6.6** | **5.8** | **5.0** |
| `--vn-teal` `#6c96ff` | **6.8** | **6.0** | **5.1** |
| `--vn-gold` `#f2b233` | **10.2** | **9.0** | **7.7** |
| `--vn-gold-lit` `#ffd27a` | — | **11.9** | — |
| white on `--vn-teal-fill` `#2854e6` | **6.0** | | |
| `--vn-paper` on `--vn-deep` `#cfdcff` | **14.0** | | |

Two values moved during the audit:

- Muted text at 46% alpha measured **4.42** — under the floor for the 0.54rem
  mono labels. It is now a solid `#8697c4` at **5.9** worst case.
- `--vn-gold` was `#965d0a` in light mode, which is unreadable on a dark ground.
  It returns to true turmeric `#f2b233`.

**If you change a colour here, recompute the ratio and update this table and the
comment in `index.css`.** Both, or neither is true.

## What replaced what

| Was | Now | Note |
| --- | --- | --- |
| Rajdhani display / Inter body | Archivo both | one family, two weights |
| Rajdhani as the mono voice | Martian Mono | a real mono, genuinely tracked |
| `--vn-violet-rgb` 118,66,224 | 217,128,31 (ember) | Horizon has no violet; decorative sites become warm |
| light tokens + dark override | one set | ~60 lines of token deleted |
| `--vn-gold` `#965d0a` | `#f2b233` | turmeric, as the brand always meant |

`--vn-violet-rgb` kept its **name** on purpose — it is referenced decoratively in
several files and renaming it would have been churn for no gain. It is no longer
violet. Treat the name as legacy.

## Open

- Content is unchanged by this pass and is the next piece of work. The strategy
  it should carry is in the second mock linked above.
- The hero gradient and canvas field are implemented for the homepage only. The
  other pages inherit tokens but not the light model yet.
