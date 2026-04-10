# 🍔 Food House — Premium Fast Food SPA

A fully-featured, professional **Single Page Application** for a fast food restaurant, built with pure **HTML, CSS & JavaScript** — no frameworks, no libraries.

> Built as a portfolio/CV project demonstrating real-world frontend development skills.

---

## 🚀 Live Features

### 🛒 Ordering System
- Browse 16 menu items across 4 categories
- Product detail page with order form
- Order summary & confirmation screen
- Animated **order tracking** (Placed → Preparing → On the Way → Delivered)
- **Coupon codes** with live price preview (`FOOD10`, `SAVE20`, `BURGER5`)

### 🗂️ Menu & Navigation
- **SPA routing** — zero page reloads, all views swap in-place
- **Category filter tabs** — All / Burgers / Pizza / Sweets / Shawarma
- **Live search** — filters cards as you type
- **Quantity stepper** on every card (+/− before ordering)
- Scroll-reveal animations on cards as you scroll

### 🛍️ Cart & Wishlist
- **Cart drawer** — slide-in panel, persisted in `localStorage`
- Add to cart from product page with quantity
- Remove items, running total, checkout
- **Wishlist / Favourites** — heart button on every card, saved to `localStorage`

### 🎨 UI / UX
- **Dark mode** toggle (🌙/☀️), preference saved
- **Promo banner** — dismissible with animation
- **Toast notifications** — replaces all `alert()` calls
- **Mobile hamburger menu** — slide-in nav drawer on small screens
- **Back to top** button — appears after scrolling 400px
- **Scroll reveal** — IntersectionObserver fade-in on cards
- Google Fonts (Poppins + Inter)
- Fully **responsive** — mobile, tablet, desktop

### 📋 Order History
- Every confirmed order saved to `localStorage`
- Viewable in a slide-in history drawer

---

## 📁 Project Structure

```
food-house/
│
├── index.html          # Main SPA — all views (Home, Product, Summary, Tracking)
├── index.css           # All styles — responsive, dark mode, animations
├── index.js            # All logic — routing, cart, wishlist, orders, coupons
│
├── banner/             # Hero banner images
├── burger/             # Burger product images
├── family/             # Family deal / pizza images
├── ice cream/          # Dessert images
├── sowarma/            # Shawarma & rolls images
└── video/              # (reserved)
```

---

## 🧠 Technical Highlights

| Feature | Implementation |
|---|---|
| SPA Routing | Custom `showView()` function, no framework |
| Persistence | `localStorage` for cart, wishlist, orders, dark mode |
| Animations | CSS `@keyframes`, `IntersectionObserver` scroll reveal |
| Responsive | CSS Grid + Flexbox, mobile-first breakpoints |
| Dark Mode | CSS custom properties toggled on `<html>` |
| Search | Real-time `keyup` filter on `data-name` attributes |
| Coupon System | Hardcoded discount map, live total recalculation |
| Order Tracking | `setInterval` step animator |

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary Red | `#e63946` |
| Primary Orange | `#ff6b00` |
| Dark Background | `#1a1a2e` |
| Font | Poppins (headings) + Inter (body) |
| Border Radius | `14px` |
| Card Shadow | `0 6px 24px rgba(0,0,0,0.10)` |

---

## 💡 Coupon Codes

| Code | Discount |
|---|---|
| `FOOD10` | 10% off |
| `SAVE20` | 20% off |
| `BURGER5` | 5% off |

---

## 🖥️ How to Run

No build step needed. Just open in a browser:

```bash
# Option 1 — open directly
open index.html

# Option 2 — use VS Code Live Server
# Right-click index.html → Open with Live Server
```

---

## 📸 Pages / Views

| View | Description |
|---|---|
| Home | Banner, menu sections, newsletter, footer |
| Product Detail | Image, description, order form, coupon |
| Order Summary | Full order review before confirming |
| Order Tracking | Animated 4-step delivery tracker |

---

## 👨‍💻 Built By

**[Your Name]**  
Frontend Developer  
📧 your@email.com  
🔗 [github.com/yourusername](https://github.com/yourusername)  
🔗 [linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
