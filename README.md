# EcoPark Africa — www.ecoparkafrica.com

*In the Green Heart of Central Africa.* An initiative of the Tsolepou Foundation.

Static website in **English (main), French (/fr/) and Spanish (/es/)**, hosted on Netlify (publish folder: `site`).

## Structure
- `src/content/en.py`, `fr.py`, `es.py`: all page text, one file per language (same structure)
- `src/build.py`: builds every page into `site/`; run `python3 src/build.py` after any change
- `src/site.css`, `src/site.js`, `src/art.py`: design, behaviour, illustrated artwork, logo and icons
- `site/data/`: editable data
  - `journal.json`: Development Journal entries (title/body in en/fr/es)
  - `plants.json`: medicinal plant catalogue (verified species only)
  - `wildlife.json`: biodiversity catalogue (confirmed species only)
  - `gallery.json`: gallery photos and videos
- `IMAGES.md`: list of photo slots and their file names

## Forms (Netlify Forms)
`interest` (Register Your Interest), `partnership`, `research`, `contact`, `newsletter`.
Submissions appear in Netlify → Forms; set up email notifications there.

## Catalogue entry example (`site/data/plants.json`)
```json
[{
  "common": {"en": "…", "fr": "…", "es": "…"},
  "scientific": "Genus species",
  "local": "…",
  "group": {"en": "Trees", "fr": "Arbres", "es": "Árboles"},
  "photo": "/assets/catalogue/genus-species.jpg",
  "characteristics": {"en": "…"},
  "habitat": {"en": "…"},
  "uses": {"en": "Documented with the consent of knowledge holders…"},
  "research": {"en": "…"},
  "status": "IUCN: Least Concern",
  "safety": {"en": "…"},
  "verified": true
}]
```
