# Paradise Nursery

Paradise Nursery is a dynamic shopping cart web application for an online
houseplant shop. It lets customers browse plants by category, view thumbnails,
names, descriptions, and prices, add plants to a shopping cart, and manage
cart items — adjusting quantities, removing items, and seeing a live running
total as they shop.

## Project Overview

- **Landing Page** – introduces the Paradise Nursery brand with a full-bleed
  background image and a "Get Started" call to action.
- **Product Listing Page** – displays houseplants grouped into three
  categories (Air Purifying Plants, Aromatic Plants, and Succulents), each
  with a thumbnail, name, and price, plus an "Add to Cart" button that
  disables once a plant has been added and updates the cart icon count.
- **Shopping Cart Page** – shows every item in the cart with its thumbnail,
  unit price, quantity controls, per-item subtotal, and the overall cart
  total, along with delete, checkout, and continue shopping actions.
- **About Us Page** – shares the Paradise Nursery story and mission.

## Tech Stack

- React (Vite)
- Redux Toolkit + React Redux for cart state management
- Plain CSS (no UI framework) for all styling

## Key Files

| File | Purpose |
|---|---|
| `src/App.jsx` | Landing page and top-level page navigation |
| `src/App.css` | Landing page background image and hero styling |
| `src/AboutUs.jsx` | Company "About Us" content |
| `src/ProductList.jsx` | Product catalog, categories, Add to Cart logic |
| `src/CartItem.jsx` | Shopping cart page: totals, quantity, delete, checkout |
| `src/CartSlice.jsx` | Redux Toolkit slice for cart state |
| `src/Navbar.jsx` | Shared navigation bar with live cart count |

## Getting Started

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Build

```bash
npm run build
```
