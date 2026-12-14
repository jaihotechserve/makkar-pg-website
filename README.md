<<<<<<< HEAD
# Makkar PG — Website with Interactive 3D Virtual Tour (Chandigarh – Mohali)

A complete, static, responsive hospitality website built with **HTML5, CSS3, Vanilla JavaScript (ES6+), and Bootstrap 5.3**, now featuring your real Makkar PG room & washroom photography and an **Interactive 3D Virtual Tour + 3D Isometric Dollhouse Floorplan**. No build tools, Node.js, or backend required — open `index.html` directly in any browser or deploy to any static host.

## Folder Structure
- `index.html` — Flagship homepage (all sections A–O + embedded Interactive 3D Virtual Tour)
- `tour.html` — Dedicated fullscreen 3D Virtual Tour & 3D Dollhouse Floorplan
- `about.html` — Brand story & hospitality philosophy
- `rooms.html` — Room categories with real photo carousels & booking steps
- `facilities.html` — Core vs. optional facilities & weekly dining menu
- `gallery.html` — Filterable masonry gallery with lightbox & zoom
- `contact.html` — Enquiry form (WhatsApp integration), map & FAQs
- `404.html`, `privacy.html`, `terms.html`, `sitemap.xml`
- `css/` — `style.css`, `animations.css`, `tour3d.css`, `responsive.css`
- `js/` — `config.js` (central configuration), `main.js`, `tour3d.js`, `gallery.js`, `contact.js`
- `assets/images/` — Includes your optimized Makkar PG photos in `rooms/` and `facilities/`, plus folders for `hero/`, `food/`, `gallery/`, `branding/`

## Quick Configuration (`js/config.js`)
Open `js/config.js` in any text editor to update:
1. **Phone, WhatsApp & Email**: `contact.phoneDisplay`, `contact.phoneHref`, `contact.whatsappNumber`, `contact.email`.
2. **Exact Address & Google Maps**: `contact.address`, `contact.googleMapsLink`, `contact.googleMapsEmbedUrl`.
3. **3D Virtual Tour Hotspots & Scenes**: Edit `tour3d.scenes[]` to add more rooms, adjust hotspot `x`/`y` percentages, or add descriptions.
4. **Room Tariffs & Availability**: Edit `rooms[]` (`priceLabel`, `availabilityLabel`, `facilities`, `images`).
5. **Weekly Dining Menu & Social Links**: Update `food.weeklyMenu`, `social.*`, and `contact.googleReviewsUrl`.
=======
makkar website
>>>>>>> 66c0f975ca28120b9e11709692fae2d1265fbd69
