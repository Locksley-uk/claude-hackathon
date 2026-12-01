# Escapement

A prototype marketplace for small-batch watches from independent makers, built around collectors and their reasons for choosing what they wear.

The prototype is three static HTML pages with no build step:

| File | What it is |
|---|---|
| `index.html` | The marketplace: market, collectors and collections, profiles, your path, and the seller side |
| `colours.html` | Three candidate colour schemes. Blued Steel was chosen. |
| `brand.html` | Three brand strategies with logos. The Circle was chosen. |

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## How it works

- **Market:** each watch shows the collectors you follow who saved it, their reasons, and its real batch size. Allocation is by draw, one per person. There are no auctions or countdown timers.
- **Collectors and profiles:** collections, a timeline, who each person learned from, and answers to newcomers' questions. Each profile can be shared as a card.
- **Your path:** you progress by reading primers and helping newcomers, not by spending.
- **Sell:** makers list a batch with a live preview, a required batch size of 100 or fewer, and a required note on why they made it.
- **Psychology toggle:** annotates each feature with the idea behind it, from René Girard (mimetic desire) and Alfred Adler (striving and social interest).

## Data

Everything is demo data. Makers, collectors and watches are fictional. The watch photos and profile thumbnails are placeholders and need replacing before any public use. Several photos resemble well-known watch designs.

Saves, follows, progress and seller listings are kept in the browser's `localStorage` only. There is no backend yet.
