# ARKAVENA Design System

ARKAVENA is a **Project Control Partner for property owners** — construction, renovation, project management, and facility care. The company's product is not "building work"; it is *control over the process of building*: scope agreed up front, every change documented, progress visible, cost held, quality checked stage by stage.

The brand voice for this is deliberate: **a practitioner who has run enough projects to know where they go wrong.** Not a contractor pitching capacity, not a marketplace, not a SaaS startup, not a luxury architecture studio.

Market: Surabaya, Sidoarjo, Gresik (Indonesia). Primary language of the interface and copy is **Bahasa Indonesia**, with English technical terms retained where the industry uses them (*scope, monitoring, quality control, facility care, ProjectView*).

---

## Sources this system was built from

| Source | What it gave us |
|---|---|
| `uploads/Screen Shot 2026-07-25 at 09.25.34.png` | Primary logo lockup (mark + wordmark + gold rule) — the color reference for the whole system |
| `uploads/Screen Shot 2026-07-25 at 09.29.01.png` | Isolated "A" mark |
| `uploads/Screenshot 2026-08-23 0920*.png` (7 files) | Current arkavena.com: desktop hero, problem section, method section, 7-step process, CTA band, footer, and a mobile hero |

**No codebase, Figma file, or font binaries were provided.** Everything below is derived from the logo and the site screenshots, then rebuilt into a coherent system. The screenshots were treated as *current state*, not as the target — see "What changed from the current site".

---

## VISUAL FOUNDATIONS

### Color

The logo is the whole palette in miniature: **deep navy + one architectural gold, on white.** Nothing else is invented.

- **Navy** `--navy-800 #16233B` is the brand navy, taken from the mark. The scale runs to `--navy-950 #080D18` for the deepest surfaces and up to `--navy-100` for hairlines on light ground. Navy is the *authority* color: dark sections, headings, borders that need to assert, primary text.
- **Gold** `--gold-500 #C1955C` is the mark's gold. It is an **accent under strict ration**: the primary button, the eyebrow label, an active tab underline, a step number, an icon glyph, the rule under a section title. It is never a background for a large area, never a gradient, never two golds in one composition. Rule of thumb: *if you can see more than three gold elements at once, remove one.*
- **Bone** `--bone-100/200` are the warm architectural whites — the default page ground. Never pure `#fff` for a page; pure white is reserved for cards sitting *on* bone, so the card reads as a document on a desk.
- **Stone** warm neutrals carry secondary and muted text. Cool grays are banned — they turn the palette corporate-blue.
- **Semantics** are muted, site-report colors, not UI-kit brights: `--signal-ok #3F7A5E`, `--signal-hold #B8863B`, `--signal-risk #A6402F`, `--signal-info #2F5D7C`. They appear as a 2px left-edge marker or a small soft-fill badge — never a full colored card.

Two grounds only per composition: **bone or navy.** `[data-theme="inverse"]` flips the semantic layer for navy sections so the same components work on both.

### Typography

Three families, each with one job:

- **`--font-display` Space Grotesk** — headings, buttons, navigation, numbers in stat blocks. A geometric grotesque with slightly mechanical joins; it reads *drawn*, like lettering on a drawing sheet. Bold (700) for headlines, Semibold (600) for component titles. Set tight: `--leading-tight 1.06`, `--tracking-tight -0.022em`.
- **`--font-body` IBM Plex Sans** — running copy, form fields, table cells. Chosen because it is a technical-documentation typeface: legible small, unromantic, warm enough not to feel like a spec sheet.
- **`--font-mono` JetBrains Mono** — the *technical register*. Eyebrow labels (`CONSTRUCTION • RENOVATION • FACILITY CARE`), step counters (`STEP 01`), document IDs, dates, cost figures, drawing references. This is the single strongest non-logo brand signal in the system: **monospaced uppercase micro-type at 11–13px with `0.14em` tracking.** Anything that behaves like a field label or a record ID is mono.

Hierarchy comes from **size and case, not weight.** Never more than three weights on a screen. No italics except a rare inline emphasis. No letter-spaced display type, no all-caps headlines.

> ⚠️ **Font substitution — needs your input.** No font files came with the brief. Space Grotesk / IBM Plex Sans / JetBrains Mono are the closest Google Fonts matches to the site screenshots. If ARKAVENA has licensed families, send the binaries and I will swap `tokens/fonts.css`.

### Layout & grid

- Content max width `--container 1280px`, wide variant `1520px`, `--gutter 24px`.
- **The architectural grid overlay is a brand motif, not decoration.** A 48px (`--grid-line`) hairline lattice at 6% ink washes across bone sections and 5% white across navy ones — `.arka-grid`. It reads as drafting paper and it is what makes a section recognizably ARKAVENA with the logo removed.
- **Structural asymmetry:** section headers sit in a left column of roughly 5/12 with content in the right 7/12, not centered. Centering is reserved for one thing only — the closing CTA band.
- **Card grids are drawn with shared 1px rules**, not gaps between floating cards: a 2×2 or 1×4 block bounded by a single outer border with internal dividers. The block reads as a table on a drawing, and no shadow is needed.
- Generous vertical rhythm: `--section-y 136px` desktop. Whitespace is the premium signal; density is reserved for data.

### Surfaces, borders, radius, shadow

- **Radius is structural and small:** `--radius-sm 4px` for buttons and inputs, `--radius-md 6px` for icon tiles and dialogs, `--radius-none` for section blocks and table cells. `--radius-tag` (pill) is allowed *only* on small status tags. No rounded hero cards.
- **Borders do the work shadows would do elsewhere.** `--border-subtle` for internal rules, `--border-strong` (navy) for an outlined secondary button or an emphasized block.
- **Shadows are near-absent.** `--shadow-raise` is a 1px offset plus a hairline — for a hovering card at most. `--shadow-overlay` exists for dialogs only. Never a soft glow, never a colored shadow.
- Cards: white on bone, 1px `--border-subtle`, `--radius-none` or `sm`, generous internal padding (`--space-8`), no shadow at rest.

### Transparency & blur

Used in two places only: the **sticky header** over a hero image (navy at 92% with a 12px backdrop blur, resolving to solid navy once scrolled), and the **image protection scrim** — a left-to-right navy gradient from 95% to 20% so headline type stays legible over site photography. No frosted-glass cards, no blurred decorative blobs.

### Imagery

Real projects only: site activity, formwork and rebar, scaffolding, finished interiors mid-handover, materials close up, a clipboard on a slab, drawings on site. The current hero — an unfinished concrete frame with workers, real Surabaya rooflines behind — is exactly right and should be the reference. Grade **warm and slightly desaturated**, with true blacks in shadow; no teal-orange grade, no lens flare, no drone-glamour shots, no stock handshakes, no hard-hat-and-tablet stock photography. Photos are cropped to hard rectangles, full-bleed or column-width — never rounded, never in a circle. When a real photo isn't available, use a flat bone panel with the grid overlay rather than a placeholder image.

### Motion

Purposeful and short. `--dur-fast 160ms` for control state changes, `--dur-base 220ms` for panels, `--dur-reveal 620ms` for a one-time section reveal (opacity 0→1 plus `translateY(12px)`, staggered ~60ms across siblings, played once). Easing `--ease-standard cubic-bezier(.2,.6,.2,1)`. **No** parallax, counters that tick up, bounce, scale-in, marquees, looping ambient animation, or scroll-jacking. Prefers-reduced-motion removes reveals entirely.

### Interaction states

- **Hover, filled:** darken one step (`--gold-500 → --gold-600`). Never lighten, never lift, never scale.
- **Hover, outlined/ghost:** border goes `--border-subtle → --border-strong`; background picks up a 4% navy wash.
- **Hover, card:** border darkens to `--border-default` and the gold accent element inside gains full opacity. The card itself does not move.
- **Hover, link:** color to `--gold-600` plus a 1px underline drawn in on `--dur-fast`.
- **Press:** darken a second step (`--gold-700`), no transform. A 1px inset border is acceptable on large buttons. Nothing shrinks.
- **Focus:** 2px `--focus-ring` (navy; gold on inverse) at 2px offset. Always visible — this is a documentation brand, keyboard users are real users.
- **Disabled:** 40% opacity, no color change, `cursor:not-allowed`.
- **Selected/active:** a 2px gold bottom rule (tabs) or a 2px gold left edge (list rows). Not a filled background.

---

## CONTENT FUNDAMENTALS

### The voice

**Calm, specific, and structural.** ARKAVENA does not sell enthusiasm; it removes uncertainty. Sentences are short and land on a concrete noun — *scope, dokumentasi, laporan, kendali, biaya, progres*. The reader is a property owner who has been burned or is afraid of being burned, and the copy earns trust by naming the failure mode before offering the fix.

The site's own structure is the model: **name the anxiety → explain the mechanism → show the sequence → invite a conversation.** Not *problem → solution → features → buy now*.

### Person and address

- **"Kami"** for ARKAVENA — collective, never "saya", never a founder's I.
- **"Anda"** for the reader — formal-you, always capitalized. Never *kamu*.
- The reader's asset is theirs: *"proyek Anda"*, *"properti Anda"*, *"kebutuhan, tujuan, dan kondisi proyek Anda"*.

### Register

Formal Indonesian, but plain — not bureaucratic. English terms stay untranslated where the trade uses them (*scope, monitoring, quality control, facility care, overrun, real-time*). Avoid Indonesian marketing inflation entirely: no *terbaik di kelasnya*, *solusi terpadu*, *bergaransi*, *harga bersaing*, no exclamation marks, no *!!!*, no *GRATIS*.

### Casing

- Headlines: **Sentence case with normal punctuation**, sometimes split across two sentences for rhythm — *"Bangunan bukan investasi terbesar Anda. Yang lebih berharga adalah kendali atas proses membangunnya."* (The current site sets these in Title Case; sentence case is the correction — see below.)
- Section titles: sentence case. Questions are allowed and used well — *"Mengapa banyak proyek menjadi lebih sulit dari yang seharusnya?"*
- Eyebrow labels and step counters: **UPPERCASE MONO** — `CONSTRUCTION • RENOVATION • FACILITY CARE`, `STEP 01`, `TAHAP 03`.
- Buttons: sentence case, verb-first — *"Diskusikan proyek Anda"*, *"Lihat cara kami bekerja"*, *"Jadwalkan diskusi proyek"*.
- Product names keep their casing: **ProjectView**, **ScopeLock**, **Facility Care**, **Trust Center**.

### Length and shape

Body paragraphs are **one to three sentences**, separated by real space rather than run together. Card copy is one sentence, maximum two, and it explains a *mechanism*: *"Setiap perubahan dibahas, dicatat, dan disetujui sebelum dilaksanakan."* Stat blocks are a mono figure plus a mono uppercase caption: `100% / SCOPELOCK & TRANSPARANSI`, `Overrun 0% / PENGENDALIAN BIAYA`.

### Emoji

**Never.** Not in UI, not in captions, not in the newsletter. Bullet separators are `•` or a gold 1px rule; there are no decorative characters beyond that.

### Voice examples

| Do | Don't |
|---|---|
| "Sebagian besar proyek tidak bermasalah karena kurangnya tenaga kerja. Masalah justru muncul ketika proses berjalan tanpa sistem yang jelas." | "Kami adalah kontraktor terpercaya dengan tim profesional berpengalaman!" |
| "Klien memperoleh laporan perkembangan proyek secara berkala tanpa harus selalu berada di lokasi." | "Pantau proyek Anda kapan saja, di mana saja! 🚀" |
| "Setiap proyek dimulai dari keputusan yang tepat." | "Wujudkan rumah impian Anda bersama kami." |
| "Diskusikan proyek Anda" | "Hubungi kami sekarang & dapatkan penawaran terbaik" |

### CTA ladder

The primary action is always **a conversation, not a purchase**: *Konsultasikan proyek* (header), *Diskusikan proyek Anda* (hero/section), *Jadwalkan diskusi proyek* (closing band). The secondary is always **evidence**: *Lihat cara kami bekerja*, *Pelajari cara kami mengelola proyek*. WhatsApp is a legitimate, prominent channel in this market and stays — but in ARKAVENA's own navy/bone treatment with the WhatsApp glyph, not in WhatsApp green.

---

## ICONOGRAPHY

The current site uses a **thin-stroke outline set consistent with Lucide** (1.5px stroke, 24px box, round caps, geometric construction) — target, eye-off, file-pen, activity, square-check, share-2, message-circle, map, tag, handshake, wrench, bar-chart, key. **No icon files were provided**, so this system links **Lucide from CDN** (`https://unpkg.com/lucide@latest`) and treats it as the official set. If ARKAVENA has its own drawn set, send it and I'll vendor it into `assets/icons/`.

Rules:
- Stroke **1.5px**, never filled, never two-tone, never a duotone accent.
- Rendered in `currentColor`. Default `--text-secondary`; `--text-accent` (gold) only when the icon is the single accent in its block.
- **Icon tile:** 40×40, `--radius-md`, background `--gold-100` on bone / `rgb(255 255 255 / .06)` on navy, 1px `--border-subtle`, glyph 20px centered. This tile is the standard way an icon appears next to a heading.
- Sizes: 16px inline with body, 20px in tiles and buttons, 24px standalone.
- **Emoji are never used as icons. Unicode is used for exactly two things:** `•` as an inline separator and `→` as a directional cue in text links. No ✓ ★ ⚡ in copy — a check is a Lucide `check` glyph.
- The logo mark is not an icon. It never appears at icon scale inside content, only in the header, footer, and favicon.

---

## Logo

`assets/` holds the supplied lockup and mark, plus derived variants (background knocked out for placement on navy). **These are the provided files, machine-processed only — nothing was redrawn.**

| File | Use |
|---|---|
| `logo-lockup.png` | As supplied, on white/bone |
| `logo-lockup-alpha.png` | Transparent background, navy letterforms — bone surfaces |
| `logo-lockup-onnavy.png` | Bone letterforms + gold blade — navy surfaces |
| `logo-mark.png` / `logo-mark-alpha.png` | The "A" alone — favicon, avatar, compact header |

Clear space: no less than the height of the wordmark's cap on all sides. Never recolor the gold blade, never place the lockup on a photograph without a solid or scrimmed panel behind it, never outline it, never add a tagline inside the clear space.

---

## Refinement pass — August 2026

`audit.md` holds the full keep / generic / refine / formalize verdict. What the pass changed:

**Typography.** A fluid `clamp()` display scale (`--step-hero` … `--step-h4`, `--step-lede`) so 390px is designed rather than squeezed. **Weight policy inverted:** 500 and 600 do the work; 700 is reserved for the hero and large mono figures. Uniform boldness was the loudest template tell. Measure caps (`--measure-hero` 17ch, `--measure-title` 22ch, `--measure-lede` 52ch, `--measure-body` 66ch) now carry as much hierarchy as size does, and every section gained a **lede** step between headline and body.

**Rhythm.** One section padding became three beats — `--rhythm-section-open`, `--rhythm-section`, `--rhythm-section-tight` — plus `--rhythm-block`, `--rhythm-stack`, `--rhythm-tight` inside them. A page now gets one opening beat, standard beats, and tight beats where a section continues the one above it. That is the difference between a composition and a stack.

**Palette contract.** `tokens/semantic.css` is now the vocabulary a team speaks: `--primary`, `--accent`, `--bg`, `--surface`, `--border`, `--text*`, plus a complete `--btn-*` state set per variant. Raw `--navy`/`--gold`/`--bone` scales are material; nothing outside that file should touch them. Old names are kept as aliases.

**Layout.** `--container-wide` retired — **one** canonical 1400px width with `clamp()` page gutters, and `--container-text` for prose. Competing widths were why alignment drifted.

**Gold discipline.** `IconTile` now defaults to a bare hairline square (gold fill is opt-in and rare), the section rule is opt-in, and `Button` carries the rule *one gold primary per section at most*. Gold was being spent on decoration.

**Grid overlay.** Quieter (4% ink) and coarser (64px), applied to two sections per page maximum. Everywhere, it was wallpaper.

**Transitions.** `SectionShell seam` draws a 1px gold rule at a dark/light boundary so the ground change reads as a decision.

**Mobile.** Breakpoint tokens, a real `MobileNav` drawer (56px rows), `RuledGrid` collapsing on its own measured width, responsive footer and stat columns, full-width CTAs below 600px, and 38/46/54px minimum button heights.

**Shapes.** `StatusTag` squared to `--radius-xs`; the pill was the one shape fighting the architectural language.

## What changed from the current site

The screenshots are the starting point, not the target. Deliberate departures:

1. **Title Case headlines → sentence case.** Title Case reads as a US contractor site; sentence case reads as a practitioner writing.
2. **Cool near-black surfaces (`#131A21`) → brand navy (`#0E1626`/`#16233B`).** The site's darks had drifted green-gray and lost the logo's navy.
3. **WhatsApp-green floating bubble → ARKAVENA navy pill with a gold glyph.** The green was the loudest color on the page and belonged to another brand.
4. **The 48px hairline grid becomes a system-wide motif**, present on both bone and navy sections, not just one band.
5. **Card grids drawn with shared rules**, replacing gapped bordered boxes — closer to a drawing sheet, and it removes visual clutter.
6. **The technical mono register is formalized** — every label, counter, ID, and figure caption. This is the recognizability-without-logo mechanism.

---

## Index

| Path | What |
|---|---|
| `styles.css` | Entry point — `@import` list only. Consumers link this. |
| `tokens/` | `fonts`, `colors`, `typography`, `spacing`, `shape`, `motion`, `semantic`, `base` |
| `assets/` | Logo lockup + mark, and derived placement variants |
| `guidelines/` | Foundation specimen cards (Colors, Type, Spacing, Brand) |
| `components/` | Reusable primitives — see below |
| `ui_kits/website/` | arkavena.com recreation |
| `ui_kits/projectview/` | ProjectView — the owner-facing project report surface |
| `SKILL.md` | Agent-Skills wrapper for use outside this project |

## Components

All primitives are React, styled only via the CSS custom properties in `tokens/`. Each has a sibling `.d.ts` (props contract) and `.prompt.md` (what & when + usage).

**`components/layout/`** — `SectionShell`, `SectionIntro`
**`components/core/`** — `Button`, `Icon`, `IconTile`, `Label`, `SectionHeading`
**`components/surfaces/`** — `Card`, `RuledGrid`, `FeatureItem`, `StatBlock`, `ProcessStep`
**`components/status/`** — `StatusTag`, `Callout`
**`components/forms/`** — `Field`, `Input`, `Select`, `Checkbox`
**`components/navigation/`** — `Header`, `MobileNav`, `Tabs`, `Footer`
**`components/data/`** — `DataTable`, `ProgressMeter`
**`components/media/`** — `ImageSlot`
**`components/overlay/`** — `Dialog`

### Intentional additions
No source defined a component inventory (brand assets + screenshots only), so this is an authored set sized to what ARKAVENA actually publishes. Three entries are worth calling out:
- **`Icon`** — a Lucide wrapper. No icon files were supplied; the set is CDN-linked and flagged as a substitution.
- **`RuledGrid`** — encodes the shared-rule card block that replaces gapped card rows. It is a layout primitive, not a generic `Grid`.
- **`SectionShell`** — owns ground, rhythm tier, container, gutters, drafting overlay, and the dark/light seam. Routing every section through it is what makes the underlying grid *felt*; hand-rolled section padding is how a page starts reading as assembled blocks.
- **`SectionIntro`** — the editorial section opener that replaces `SectionHeading` (which hardcoded 700 weight and a mandatory gold rule). `SectionHeading` is retained for compatibility but new work should use `SectionIntro`.
- **`MobileNav`** — the drawer `Header` opens below 900px.
- **`Label`** — the mono uppercase micro-label. Broken out as its own component because it is the system's core brand signal and must never drift into the body font.

Deliberately **not** built, because ARKAVENA has no use for them yet: Avatar, Toast, Tooltip, Accordion, Breadcrumb, Pagination, Switch, Radio. Add them when a real surface needs them.

## UI kits

| Kit | Status |
|---|---|
| `ui_kits/website/` | Recreation of arkavena.com's home page from the supplied screenshots, rebuilt on the new visual language. Interactive nav + consultation dialog. Hero photography is a placeholder. |
| `ui_kits/projectview/` | **Proposal, not a recreation.** ProjectView is named on the site but no screens were supplied; six of its seven views are intentionally left blank. |

No slide template was supplied, so no sample slides were created.
