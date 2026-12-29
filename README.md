# Your Hardware Shop — Website

A fast, mobile-first static website for a local hardware shop, built with **plain HTML, CSS, and vanilla JavaScript**. It uses relative file paths only and requires no backend, database, API keys, Node, npm, or build step—ready to host directly on **GitHub Pages** (`https://username.github.io/repo-name/`).

## Folder Structure

```text
.
├── index.html            # Main page (all 7 sections)
├── css/
│   └── style.css         # Mobile-first styles (dark charcoal + safety orange)
├── js/
│   └── script.js         # Shop settings, categories data, search/filter, WhatsApp form
├── assets/
│   └── images/           # Local images and favicon.svg
├── .nojekyll             # Tells GitHub Pages to serve plain static files directly
├── .gitignore            # Ignores OS/editor temp files
└── README.md             # Setup and editing guide
```

## Included Sections

1. **Header** — Shop name, navigation links, Call Now button, and accessible mobile menu.
2. **Hero** — Tagline with Call Now and WhatsApp Us buttons.
3. **Product Categories** — Searchable and filterable category cards (no invented prices).
4. **About the Shop** — Editable overview and service notes.
5. **Brands We Stock** — Replaceable placeholder brand slots.
6. **Contact** — Address, opening hours, embedded map (no API key required), and an enquiry form that opens WhatsApp with your message pre-filled.
7. **Footer** — Navigation, contact links, and dynamic copyright year.

## How to Customize

### 1. Update Shop Name, Phone, WhatsApp, and Email
Open `js/script.js` and edit `SHOP_CONFIG` at the top of the file:

```js
const SHOP_CONFIG = {
  shopName: "Your Actual Shop Name",
  phoneHref: "tel:+919876543210",
  phoneDisplay: "+91 98765 43210",
  // Digits only: country code + phone number (no '+' or spaces)
  whatsappNumber: "919876543210",
  email: "shop@yourdomain.com",
};
```

Also update the `<title>`, `<meta name="description">`, and Open Graph tags inside `<head>` in `index.html`.

### 2. Edit Product Categories
In `js/script.js`, edit the `CATEGORIES` array. Each entry supports:

- `id`: unique slug (e.g. `"garden-tools"`)
- `name`: display heading on the card
- `group`: `"tools"`, `"utilities"`, or `"supplies"` (controls the filter buttons)
- `groupLabel`: short text shown above the card title
- `section`: `"featured"` (shows a photo) or `"more"` (shows a vector icon frame)
- `image`: relative path inside `assets/images/` (only needed when `section` is `"featured"`)
- `items`: short list separated with `·`
- `keywords`: extra search terms customers might type

Example entry:

```js
{
  id: "garden-tools",
  name: "Garden Tools",
  group: "supplies",
  groupLabel: "Supplies & Safety",
  section: "more",
  icon: "trowel",
  items: "Shears · Shovels · Hoses · Sprayers",
  keywords: ["garden", "hose", "pruner", "shovel"],
}
```

### 3. Replace Brands, Address, Hours & Map
Open `index.html` and replace the bracketed placeholders:

- **Hero subtitle & About section**: Replace `[City / Area]` and placeholder paragraph copy.
- **Brands section (`#brands`)**: Replace `[Power Tool Brand]`, etc., with the real brands you stock.
- **Address & Opening Hours (`#contact`)**: Replace the street address, postal code, and store hours.
- **Embedded Map (`#shop-map`)**: Replace `Hardware%20Store` in both the `iframe` `src` and the `Open in Google Maps` link with your URL-encoded shop name and address. No API key is needed.

### 4. Replace Images
Drop your own photos into `assets/images/` using the same filenames (or update the paths in `index.html` and `js/script.js`):

- `hero-store.jpg` (landscape, 16:9 recommended)
- `power-tools.jpg`, `hand-tools.jpg`, `electrical.jpg`, `plumbing.jpg` (4:3 recommended)
- `about-shop.jpg` (4:3 recommended)
- `favicon.svg`

Keep image paths **relative** (`assets/images/...`, never `/assets/images/...`) so the site works at any repository subpath.

## How to Deploy to GitHub Pages

1. Create a new public repository on GitHub (for example, `my-hardware-shop`).
2. Upload/push the plain static files (`index.html`, `css/`, `js/`, `assets/`, `.nojekyll`, `.gitignore`, `README.md`) to the `main` branch.
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. After a minute or two, your live site will be available at:
   `https://<your-username>.github.io/<your-repo-name>/`

The empty `.nojekyll` file in the root ensures GitHub Pages skips Jekyll processing and serves all folders directly.

## Local Preview

Simply double-click `index.html` to open it in any web browser—no server or build command needed.
