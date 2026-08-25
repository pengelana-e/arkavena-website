# ARKAVENA design system — audit before refinement

Read this before touching anything. It is the verdict on what exists today, written against the refinement brief.

---

## 1. Already strong — preserve exactly

| What | Why it stays |
|---|---|
| **Navy + gold + bone relationship** | Taken from the mark, correctly rationed. The gold ration rule ("if you can see more than three gold elements at once, remove one") is the single most valuable rule in the system. |
| **The mono technical register** | `Label`, `STEP 04`, `DOC-2026-0418`, mono figures in `StatBlock`. This is what makes the brand recognizable with the logo removed. Keep and extend, don't dilute. |
| **`RuledGrid`** — shared-rule card blocks | Correctly rejects floating gapped cards. This is the architectural move in the system. |
| **Borders carry depth, shadows near-absent** | Right call for a documentation brand. Keep `--shadow-overlay` confined to `Dialog`. |
| **Two grounds only (bone / navy), `[data-theme="inverse"]`** | Correct structure. The problem is rhythm between them, not the mechanism. |
| **48px drafting grid as motif** | Keep. Needs to become *quieter and more selective*, not removed — see §3. |
| **Content strategy and copy** | Sentence case, "Kami"/"Anda", mechanism-not-benefit card copy, conversation-not-purchase CTAs. Untouched. |
| **Information architecture** | Hero → problem → method → process → services → proof → CTA. Untouched. |

---

## 2. Reads generic / AI-generated — must change

| Symptom | Diagnosis |
|---|---|
| **Everything important is 700 weight** | `h1`–`h5` are all `--weight-bold`, and `SectionHeading` hardcodes 700 at `--text-3xl`. Uniform boldness is the loudest AI-template tell. Editorial hierarchy comes from **size, measure, and space** — 700 should be rare. |
| **Every section is `--space-14` top and bottom** | Identical padding on all seven sections means no rhythm: nothing is a beat, nothing is a pause. The page reads as independent blocks stacked, exactly as the brief describes. |
| **Every section repeats the same 5/7 split** | Asymmetry used four times in a row stops being asymmetry and becomes a template. |
| **The grid overlay is on nearly every section** | Applied everywhere, it becomes wallpaper and reads as decoration — the opposite of intent. |
| **`IconTile` gold-100 fill on every feature** | A soft gold rounded square repeated 9+ times per page is a SaaS feature-card trope, and it spends the gold ration on decoration rather than on the one action that matters. |
| **Type scale is fixed px with no fluid behavior** | `--text-5xl: 56px` in a hero at 390px wide is the cramped mobile the brief calls out. |
| **Two competing container widths** | `--container 1280` and `--container-wide 1520` are both in use (`Header`/`Footer` wide, sections wide, `CtaSection` narrow) with no rule. Alignment drifts and the underlying grid is not felt. |
| **Semantic token names don't match how a team talks** | `--action-primary`, `--surface-page`, `--text-accent` are serviceable but incomplete — no `--primary`/`--secondary`, no interactive state set per variant, no `--border-*` completeness. The brief asks for a formal palette contract. |
| **No mobile system at all** | `Header` renders a hidden hamburger that does nothing; `Footer` is a hard 4-column grid; `ProcessSection` is a hard 4-column grid; `RuledGrid` takes a fixed `columns` number with no responsive behavior. Nothing below 1280px is designed. |
| **`--radius-tag: 999px` pills** | Status pills in a documentation brand should be squared. The pill is the one shape that fights the architectural language. |

---

## 3. Needs refinement (keep the idea, fix the execution)

- **Grid overlay** → reduce to 4% ink, raise pitch to 64px, and apply to *two* sections per page maximum (the hero's dark ground and one bone analytical section). It should be felt, not seen.
- **Section rhythm** → three tiers instead of one: an **opening** beat (largest), a **standard** beat, and a **tight** beat for sections that belong to the one above them. Dark→light transitions get a hairline gold rule at the seam so the change reads as intentional.
- **`SectionHeading`** → weight down to 500/600, cap the measure at `--measure-title` (18ch display / 22ch section), drop the mandatory 40px gold rule to *optional* so gold isn't spent on every heading.
- **`IconTile`** → default tone becomes a bare hairline square with the glyph in `--text-secondary`; the gold-filled tone becomes opt-in and rare.
- **Cards** → radius 0 stays; increase internal padding at the top of the block (`--space-9`) and tighten the title→body gap; hover darkens the *border only*, and only when `interactive`.
- **`Button`** → formalize four variants (primary / secondary / tertiary-text / inverse), each with rest/hover/active/disabled/focus tokens rather than inline computed strings. Primary gold appears **once per section at most**.
- **Hero** → the three stacked paragraphs are a wall. Promote the first to a lede at `--text-lg`, demote the other two into a two-column supporting grid, and give the CTA pair its own band above the stat bar. Scrim lightens from 0.97 to 0.88 so the photograph survives.
- **Photography** → document a crop-and-grade contract (aspect ratios, warm/desaturated grade, scrim opacity ceiling) so image treatment is a token decision, not a per-page one.

---

## 4. Should become formal tokens / components

**New tokens**
- `--step-*` fluid type scale via `clamp()`; `--measure-lede`, `--measure-body`, `--measure-title`
- `--rhythm-section-open`, `--rhythm-section`, `--rhythm-section-tight`, `--rhythm-block`, `--rhythm-stack`
- `--gutter-page` (responsive), `--container` (single canonical width + `--container-text`)
- Palette contract: `--primary`, `--primary-hover`, `--primary-active`, `--secondary`, `--accent`, `--bg`, `--bg-alt`, `--surface`, `--surface-alt`, `--border`, `--border-strong`, `--text`, `--text-secondary`, `--text-muted`, `--text-inverse`
- `--bp-sm/md/lg`, `--scrim-strong/soft`, `--grid-ink` at the new 4%

**New components**
- `SectionShell` — owns ground (bone/navy), rhythm tier, container, gutters, optional grid overlay, and the seam rule. Every section goes through it; this is what makes the grid felt.
- `MobileNav` — the drawer the hamburger currently doesn't open.
- `Eyebrow` / `Meta` split out of `Label` if metadata and eyebrows need different sizes (decide during §13).

**Retire**
- `--radius-tag` pill on `StatusTag` → `--radius-xs`
- `--container-wide` as a second competing width
