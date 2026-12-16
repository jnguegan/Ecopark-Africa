# Photos for EcoPark Africa

Every image slot on the site shows an illustrated rainforest placeholder until a photo is added.
To add a photo: save it as **site/assets/img/<name>.jpg** (exact name below), then rebuild (`python3 src/build.py`).
Landscape photos about 2000 px wide, JPG, under 500 KB each, work best. Mark architectural renderings as concepts (the site already does this for cabin and canopy slots).

| File name | Where it appears |
|---|---|
| hero-home.jpg | Homepage hero (full screen, landscape, at least 2400 px wide): rainforest, giant trees, morning mist, ideally an elevated cabin. A video can be used instead: assets/video/hero-home.mp4 |
| home-intro.jpg | Section image (home intro) |
| tile-rainforest.jpg | Homepage tile: rainforest |
| tile-cabins.jpg | Homepage tile: cabins |
| tile-plants.jpg | Homepage tile: plants |
| tile-wildlife.jpg | Homepage tile: wildlife |
| tile-fishing.jpg | Homepage tile: fishing |
| tile-research.jpg | Homepage tile: research |
| tile-foundation.jpg | Homepage tile: foundation |
| tile-development.jpg | Homepage tile: development |
| band.jpg | Background for the dark call-to-action bands (shown faint, behind text) |
| hero-about.jpg | Top banner of the about page |
| about-intro.jpg | Section image (about intro) |
| about-community.jpg | Section image (about community) |
| hero-forest-retreat.jpg | Top banner of the forest retreat page |
| retreat-intro.jpg | Section image (retreat intro) |
| hero-experiences.jpg | Top banner of the experiences page |
| exp-exploration.jpg | Experiences page card: exploration |
| exp-fishing.jpg | Experiences page card: fishing |
| exp-plants.jpg | Experiences page card: plants |
| exp-birds.jpg | Experiences page card: birds |
| exp-wildlife.jpg | Experiences page card: wildlife |
| exp-trees.jpg | Experiences page card: trees |
| exp-canopy.jpg | Experiences page card: canopy |
| exp-photo.jpg | Experiences page card: photo |
| exp-wellness.jpg | Experiences page card: wellness |
| exp-education.jpg | Experiences page card: education |
| hero-medicinal-plants.jpg | Top banner of the medicinal plants page |
| plants-intro.jpg | Section image (plants intro) |
| hero-conservation.jpg | Top banner of the conservation page |
| conservation-intro.jpg | Section image (conservation intro) |
| hero-research-education.jpg | Top banner of the research education page |
| research-intro.jpg | Section image (research intro) |
| hero-central-africa.jpg | Top banner of the central africa page |
| region-intro.jpg | Section image (region intro) |
| region-why.jpg | Section image (region why) |
| hero-gallery.jpg | Top banner of the gallery page |
| hero-foundation.jpg | Top banner of the foundation page |
| hero-partnerships.jpg | Top banner of the partnerships page |
| partners-intro.jpg | Section image (partners intro) |
| hero-contact.jpg | Top banner of the contact page |
| hero-journal.jpg | Top banner of the journal page |
| hero-register-interest.jpg | Top banner of the register interest page |
| hero-legal.jpg | Top banner of the legal page |
| hero-privacy.jpg | Top banner of the privacy page |
| gallery-rainforest.jpg | Gallery page category preview: rainforest |
| gallery-trees.jpg | Gallery page category preview: trees |
| gallery-plants.jpg | Gallery page category preview: plants |
| gallery-wildlife.jpg | Gallery page category preview: wildlife |
| gallery-rivers.jpg | Gallery page category preview: rivers |
| gallery-accommodation.jpg | Gallery page category preview: accommodation |
| gallery-development.jpg | Gallery page category preview: development |
| gallery-community.jpg | Gallery page category preview: community |
| gallery-science.jpg | Gallery page category preview: science |
| og-image.jpg | Picture shown when the site is shared on WhatsApp/Facebook/LinkedIn (1200 x 630) |

## Gallery photos

Once real photos exist, list them in **site/data/gallery.json**, for example:

```json
[
  {"src": "/assets/gallery/forest-01.jpg", "category": "rainforest", "caption": {"en": "Morning mist", "fr": "Brume du matin", "es": "Niebla matinal"}},
  {"src": "/assets/gallery/cabin-concept.jpg", "category": "accommodation", "concept": true}
]
```

Categories: rainforest, trees, plants, wildlife, rivers, accommodation, development, community, science.
