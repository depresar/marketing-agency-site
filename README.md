# Saffron Social: demo site for a marketing agency

A demo landing page for a fictional Dubai creator and UGC marketing agency. The structure follows the client's reference (agency.nycsocialclub.com), with a cleaner layout and smaller type.

All texts, brands, numbers, contacts and people are **placeholders** and will be replaced with the client's real content.

## Structure
```
index.html        page markup, one <section> per block (handy for Tilda Zero Block)
css/style.css     styles; colors and fonts are at the top (:root)
js/main.js        scroll animations, lazy video, count-up numbers
assets/video/     hero.mp4 (desktop), hero-mobile.mp4 (portrait), 9:16 case clips
assets/img/       posters, event photos, founder photo, logo.svg
```

## Palette
| Token   | Hex       | Use                         |
|---------|-----------|-----------------------------|
| Ink     | `#0D0C0B` | background                  |
| Surface | `#171513` | cards                       |
| Saffron | `#F5A524` | buttons, accents            |
| Ember   | `#FF5B35` | tags, results cards         |
| Sand    | `#F4EEE5` | light sections              |

Fonts: Manrope (headings), Inter (body), Google Fonts.

## Media
Stock videos are from [Mixkit](https://mixkit.co) (free licence, commercial use allowed). The founder photo is from Unsplash.

## Run locally
```bash
python3 -m http.server 8000
```
