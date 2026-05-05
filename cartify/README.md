# Cartify — Smart Shopping

A fully featured e-commerce front-end built with vanilla HTML, CSS, and JavaScript.
No build tools, no frameworks, no dependencies — just open it in a browser.

---

## Running in VS Code

### Recommended — Live Server extension

1. Open VS Code
2. Install **Live Server** by Ritwick Dey  
   (`Ctrl+Shift+X` → search "Live Server" → Install)
3. Open the `cartify/` folder in VS Code (`File → Open Folder`)
4. Right-click `index.html` → **Open with Live Server**
5. Browser opens at `http://127.0.0.1:5500`

> Live Server is required because product images load from Unsplash (network)
> and AI recommendations call the Anthropic API — both need HTTP, not `file://`.

### Alternative — Node serve

```bash
npx serve .
```
Then open `http://localhost:3000`.

---

## Features

| Page / Feature     | Description |
|--------------------|-------------|
| Home               | Hero, categories, flash sale banner with countdown, featured & trending |
| Shop               | 36 products, filter by category / price / rating / brand, sort, search, pagination (18/page) |
| Product Detail     | Full info, specs, AI recommendations, **customer reviews & ratings** |
| Cart               | Add/remove, quantity, coupon codes, free shipping threshold |
| Checkout           | 3-step: shipping → payment → review |
| Orders             | History with live progress tracker |
| Admin              | KPIs, product list, order management, analytics |
| **Login**          | Email + password, remember me |
| **Register**       | Full registration with password strength meter |
| **Forgot Password**| Email-based reset flow (simulated) |
| **Profile**        | Edit personal info, change password, view orders (3 tabs) |
| **Wishlist**       | Save products, view & remove saved items |
| **Reviews**        | Star ratings, written reviews, helpful votes, delete own review |
| Dark / Light mode  | Toggle in nav, preference saved across sessions |
| Peso (₱) pricing   | All prices in Philippine Peso |

---

## Test accounts

Create an account with **Sign Up** in the nav.  
All accounts are stored in your browser's `localStorage`.

---

## Coupon codes

| Code      | Discount |
|-----------|----------|
| `SAVE20`  | 20% off  |
| `CARTIFY` | 20% off  |

---

## Project structure

```
cartify/
├── index.html              ← Entry point, markup only
├── styles.css              ← All styling (dark + light mode, 2700+ lines)
├── README.md
└── js/
    ├── data.js             ← 36 products, orders, chart data
    ├── state.js            ← All shared state (cart, auth, reviews, wishlist)
    ├── theme.js            ← Dark / light mode toggle
    ├── helpers.js          ← Utilities: formatPrice, auth helpers, nav update
    ├── toast.js            ← Toast notification system
    ├── router.js           ← SPA navigation with browser back/forward support
    ├── auth.js             ← Login, Register, Forgot Password, Profile, Wishlist
    ├── reviews.js          ← Customer reviews & ratings system
    ├── init.js             ← App startup — runs last
    └── pages/
        ├── product-card.js ← Shared product card template
        ├── home.js         ← Home page with hero, promo banner, sections
        ├── shop.js         ← Shop with filters, sort, pagination
        ├── detail.js       ← Product detail with reviews
        ├── cart.js         ← Cart page
        ├── checkout.js     ← 3-step checkout
        ├── orders.js       ← Order history & tracker
        └── admin.js        ← Admin dashboard
```

---

## Notes

- **Images** load from Unsplash CDN — internet connection required
- **AI recommendations** call the Anthropic API — internet connection required  
- All user data (accounts, cart, wishlist, reviews) persists in `localStorage`
- Theme preference persists across page refreshes
