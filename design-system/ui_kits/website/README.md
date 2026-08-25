# UI kit — arkavena.com (marketing website)

Recreation of the ARKAVENA marketing site from the seven supplied screenshots, rebuilt on this design system's tokens and components. **No site source code or Figma file was provided**, so this is a faithful structural recreation of the observed page, not a code-level copy — content and section order follow the screenshots verbatim; treatment follows the new visual language documented in the root `readme.md` (sentence-case headlines, brand navy in place of the site's green-gray darks, the 48px grid on both grounds, ARKAVENA-colored WhatsApp affordance).

## Files
| File | Contents |
|---|---|
| `index.html` | Full interactive home page. Header nav is click-through; every CTA and the WhatsApp pill open the consultation dialog; the dialog's submit is gated on the privacy checkbox. |
| `Hero.jsx` | Scrimmed hero + four-stat proof bar. The photographic layer is a flat placeholder — **replace with a real project photograph.** |
| `Sections.jsx` | `ProblemSection`, `MethodSection`, `ProcessSection`, `ServicesSection`, `ProofSection`, `CtaSection` |

## Screens observed but not yet built
Layanan detail, Sektor, Wilayah, Panduan (blog index + article), Tentang, Trust Center, Portofolio, and the mobile hero. The mobile screenshot confirms the same content stacks single-column with full-width buttons and a 2×2 stat grid.

## Known deviations
- Hero imagery is a placeholder gradient, not the real photo.
- The 7-step process reads 4-up then 3-up on the live site; here it is a 4-column grid that wraps identically.
- Sector and Wilayah pages are represented only by the `ProofSection` project register.
