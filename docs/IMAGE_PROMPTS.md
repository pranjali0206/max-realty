# Service page images: prompts

All 12 images in `public/images/services/` were generated with Canva AI from the prompts below,
then cropped and compressed by `scripts/service-images.mjs`.

To replace one:
1. Generate it again, or swap in a real photo.
2. Save the full-size source with the **same file name** in a folder.
3. Run `node scripts/service-images.mjs <that-folder>`. The script crops to the size below and writes WebP at quality 75, stepping the quality down until the file is ≤ 200 KB.

These are illustrative AI images. Never caption them as real clients, projects or staff. Their alt
text, in `src/content/services/*.ts`, starts with "Illustration:". If you switch to real photos, update
the alt text too.

## Global style (append to every prompt)

> photorealistic, Indian setting, Indore Madhya Pradesh, warm natural daylight, clean modern premium look, soft depth of field, neutral background with subtle warm tones, no text, no logos, no watermarks, no brand names, no readable documents or numbers.

## Prompts

| File | Size | Used on | Prompt |
|---|---|---|---|
| services-hub-hero.webp | 1600×900 | /services hero | A friendly Indian property advisor in a modern office explaining options to a young couple at a desk, laptop and printed plans on the table |
| home-loans-hero.webp | 1200×900 | Home Loans hero | A happy young Indian couple signing loan papers at a bank-style desk with a smiling advisor, keys on the table |
| home-loans-card.webp | 800×600 | Hub card + related | Close-up of hands holding a small house model and house keys over a desk with a calculator |
| legal-documents-hero.webp | 1200×900 | Legal hero | An Indian lawyer reviewing a stack of property papers with a magnifying glass at a wooden desk, stamp pad and pen nearby (papers blurred, unreadable) |
| legal-documents-card.webp | 800×600 | Hub card + related | Neatly organised property file folders tied with red tape on a desk, soft light |
| emi-calculator-hero.webp | 1200×900 | EMI hero | A young Indian professional at home using a calculator and laptop with a notebook, planning finances, cosy living room |
| emi-calculator-card.webp | 800×600 | Hub card + related | Flat lay of a calculator, coins, a small house model and a notebook on a light table |
| property-valuation-hero.webp | 1200×900 | Valuation hero | An Indian surveyor with a tablet standing on a plotted township road at golden hour, boundary stones and new villas in the background |
| property-valuation-card.webp | 800×600 | Hub card + related | Aerial view of neat residential plots with boundary markers and wide roads in an Indian township |
| resale-assistance-hero.webp | 1200×900 | Resale hero | An Indian family handing over house keys to new buyers in front of a modern duplex villa, everyone smiling |
| resale-assistance-card.webp | 800×600 | Hub card + related | A modern Indian duplex villa exterior with a small wooden "sold" style signboard (blank, no text) |
| cta-band-bg.webp | 1920×600 | CTA band texture (shown at 15% opacity over ink) | Abstract aerial of an Indian township road grid at dusk, dark and moody |

## Notes on the current files

- **emi-calculator-card.webp**: generated at 16:9 and centre-cropped to 4:3, so the edges of the flat lay are trimmed.
- **resale-assistance-card.webp**: the generator left out the blank signboard. The alt text matches what the image shows (a villa with a lawn and driveway). Regenerate if you want the signboard.
- **legal-documents-hero.webp**: a stray placeholder text box was removed in Canva before export.
