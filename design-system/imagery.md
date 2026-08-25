# ARKAVENA image system — slot register

No final project photographs exist yet. The homepage therefore declares **slots**, not pictures. Every slot is an `<ImageSlot>`: until a `src` is supplied it renders a labelled architectural placeholder carrying its own name, ratio and intent, so the composition can be judged now and filled later **without redesigning anything**.

**Rule: never fabricate a photograph, a project name, a location, a client, or an outcome.** A labelled empty slot is more credible than an invented image.

## Grade contract

All ARKAVENA photography shares one treatment so the page reads as one shoot:
- **Warm and slightly desaturated.** True blacks in shadow; no teal-orange grade, no lifted blacks, no HDR.
- **Documentary, not staged.** Real site activity, real materials, real weather. No stock handshakes, no hard-hat-and-tablet, no drone glamour, no lens flare.
- **Hard rectangular crops only.** Never rounded, never circular, never feathered.
- Overlay is applied by the slot, never baked into the file.

## Overlay treatments

| Value | What it is | Use for |
|---|---|---|
| `strong` | Navy 94% → 34% left-to-right (`--scrim-strong`) | Headline type sitting over a photograph |
| `soft` | Navy 86% → 10% bottom-up (`--scrim-soft`) | Caption or metadata at the base of an image |
| `flat` | Even navy 52% wash | An image acting as a quiet ground |
| `none` | Bare photograph | Editorial images with type beside, not over, them |

## Slot register

| Slot | Section | Ratio (desktop / mobile) | Focal | Overlay | Intent |
|---|---|---|---|---|---|
| `HERO_PROJECT_IMAGE` | 02 Hero | 21:9 / 4:5 | `62% 44%` | `strong` | Structure mid-build with workers active; real city context behind. The single most important photograph on the site. |
| `SITE_ACTIVITY_IMAGE` | 03 Problem | 3:2 / 4:3 | `50% 50%` | `flat` | Unresolved site conditions — scaffolding, stacked material, partial work. Reads as the tension the copy names. |
| `SERVICE_CONSTRUCTION_IMAGE` | 05 Services | 4:5 / 3:2 | `50% 40%` | `none` | New structure going up; formwork or frame legible. |
| `SERVICE_RENOVATION_IMAGE` | 05 Services | 4:5 / 3:2 | `50% 45%` | `none` | Existing building being altered — old and new surface meeting. |
| `SERVICE_PROJECT_CONTROL_IMAGE` | 05 Services | 4:5 / 3:2 | `50% 50%` | `none` | Drawings, a clipboard, or a marked-up plan **on site** — never a desk stock shot. |
| `SERVICE_FACILITY_IMAGE` | 05 Services | 4:5 / 3:2 | `50% 50%` | `none` | Maintenance in progress on a completed building. |
| `PROJECT_IMAGE_01` | 06 Proof | 3:2 / 4:5 | `50% 45%` | `soft` | Lead editorial project image, full-bleed scale. Finished or near-finished building. |
| `PROJECT_IMAGE_02` | 06 Proof | 4:5 / 4:5 | `50% 50%` | `soft` | Secondary project, portrait crop. |
| `PROJECT_IMAGE_03` | 06 Proof | 4:5 / 4:5 | `50% 50%` | `soft` | Third project, portrait crop. |
| `DOCUMENTATION_IMAGE` | 07 Trust | 4:3 / 3:2 | `50% 50%` | `none` | Evidence of the documentation discipline: photo log, marked drawing, signed record. |
| `PROJECTVIEW_UI_IMAGE` | 08 ProjectView | 16:9 / 3:2 | `0% 0%` | `none` | A ProjectView screen. Until the product is confirmed this stays a slot — do not mock a fake dashboard as if it shipped. |

## Crop behaviour

- `object-fit: cover` always; the **focal point** is the part that must survive every crop. Set it per slot, never rely on centre.
- Desktop ratios are wide or portrait by role; **mobile ratios are declared separately** via `ratioMobile` because a 21:9 hero becomes a letterbox sliver at 390px. The hero goes 21:9 → 4:5, the proof band goes 3:2 → 4:5, service images go portrait → landscape (they sit above copy on mobile rather than beside it).
- **Hero exception:** the hero slot is stretched to the height of the hero's own content, so on desktop it is taller than its declared 21:9 — the ratio governs the supplied file and the mobile crop, not the desktop box. Cover-crop with the focal point still applies, so replaceability is unaffected.
- Minimum supply size: **2400px on the long edge**, JPEG quality 80+, sRGB.

## Filling a slot

Add `src` (and `alt` in Bahasa Indonesia describing what is shown). Adjust `focal` if the subject sits off-centre. Change nothing else — no layout, no ratio, no overlay.
