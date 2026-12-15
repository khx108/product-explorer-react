# Northstar — React Product Explorer

A responsive mini e-commerce product explorer built for **Assignment 1 (React, 5 Marks)**. It fetches product data from DummyJSON and demonstrates React functional components, Hooks, custom Hooks, React Router, Context API, `useReducer`, and browser `localStorage`.

## Features

- Fetches the complete sample product catalogue from `https://dummyjson.com/products?limit=0`.
- Displays products as reusable cards, including images, category, rating, discount, and price.
- Includes loading, error, empty-search, and retry states.
- Searches product titles, descriptions, and brands with a **500 ms debounced value** using the custom `useDebounce` Hook.
- Filters products by category.
- Uses React Router dynamic routes at `/product/:id` to show one product's details.
- Manages the cart with Context API and `useReducer` actions: `ADD_TO_CART`, `REMOVE_FROM_CART`, `UPDATE_QUANTITY`, and `CLEAR_CART`.
- Displays the total quantity of items in the navigation bar.
- Saves the cart to `localStorage` and restores it after a refresh.
- Uses functional components and Hooks only; no class components and no UI component library.

## Technology

- React
- Vite
- React Router (declarative routing)
- JavaScript (ES modules)
- DummyJSON public products API
- Browser `localStorage`
- Custom CSS

## Requirements

- Node.js **20.19+** or **22.12+** (use a current LTS release compatible with Vite).
- npm (included with Node.js).
- Internet connection to retrieve products from DummyJSON and Google Fonts.

Check your versions:

```bash
node -v
npm -v
```

## Setup and run locally

1. Download or clone this repository.
2. Open a terminal in the `product-explorer` project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed in the terminal (normally `http://localhost:5173`).

6. To create and preview a production build:

   ```bash
   npm run build
   npm run preview
   ```

## Routes

| Route | Page |
|---|---|
| `/` | Product listing, search, and category filter |
| `/product/:id` | Dynamic product details page |
| `/cart` | Shopping cart and quantity management |

## API endpoints used

| Purpose | Endpoint |
|---|---|
| Full product catalogue | `https://dummyjson.com/products?limit=0` |
| Product details | `https://dummyjson.com/products/{id}` |

Categories are generated from the `category` values in the fetched product objects. This keeps the category filter in sync with the catalogue.

## Project structure

```text
product-explorer/
├── public/
│   └── _redirects
├── screenshots/
├── src/
│   ├── components/
│   │   ├── CartItem.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── FeedbackState.jsx
│   │   ├── Footer.jsx
│   │   ├── LoadingState.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   └── SearchBar.jsx
│   ├── context/
│   │   ├── CartContext.jsx
│   │   └── cartReducer.js
│   ├── hooks/
│   │   └── useDebounce.js
│   ├── pages/
│   │   ├── Cart.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── ProductDetails.jsx
│   ├── services/
│   │   └── productApi.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## How the important logic works

### 1. Product API

`src/services/productApi.js` contains the two API functions. `getProducts()` retrieves the catalogue. `getProductById(id)` retrieves the product selected by the dynamic route. Both check `response.ok` and throw a readable error when the request fails.

### 2. Debounced search

`src/hooks/useDebounce.js` stores a delayed value. When the input changes, it starts a 500 ms timer. If another keystroke arrives before the timer finishes, the cleanup function cancels the previous timer. The Home page filters the already-fetched catalogue using the debounced value.

### 3. Cart reducer and context

`src/context/cartReducer.js` is a pure reducer. It returns a new cart array for each action and does not directly modify the previous state. `CartContext.jsx` makes the cart and dispatch function available throughout the app. The Navbar calculates its count by summing item quantities, not by counting distinct product rows.

### 4. Cart persistence

The reducer's lazy initializer reads and validates saved cart data from `localStorage`. A `useEffect` in `CartContext.jsx` writes the updated cart to `localStorage` whenever the cart changes. Browser storage is deliberately kept outside the reducer because reducers should remain pure.

## Manual testing checklist

Use this checklist before submitting:

- [ ] The home page fetches and displays products.
- [ ] A loading indicator appears while products are being fetched.
- [ ] Disconnect the internet or use browser DevTools to simulate a failed request; verify the error state and retry button.
- [ ] Search for a product name. Pause typing and verify results update after approximately 500 ms.
- [ ] Select a category and verify only products in that category appear.
- [ ] Combine search and category filtering.
- [ ] Open a product and confirm the URL follows `/product/{id}`.
- [ ] Open an invalid product URL such as `/product/999999`; verify the not-found product error.
- [ ] Add one product to the cart; verify the Navbar count becomes 1.
- [ ] Add the same product again; verify the cart has one row with quantity 2.
- [ ] Increase and decrease quantity from the cart page.
- [ ] Remove a product and verify the Navbar count and subtotal update.
- [ ] Add products, refresh the browser, and verify the cart is restored.
- [ ] Clear the cart and verify the empty-cart state.
- [ ] Check the layout at desktop and mobile widths.

## Screenshots for submission

After running the project, capture your own screenshots and place them in `screenshots/`. Suggested screenshots:

1. `01-home.png` — product listing with search and category filter.
2. `02-search-filter.png` — filtered product results.
3. `03-product-details.png` — a product details page showing `/product/:id`.
4. `04-cart.png` — cart showing at least two products and their quantities.
5. `05-cart-persistence.png` — cart still populated after refreshing the browser.

Add the screenshots to the repository before submitting. Do not use placeholder screenshots: capture the application running on your own computer.

## GitHub submission

Create a new empty GitHub repository, then run these commands from the project folder (replace the URL with your own repository URL):

```bash
git init
git add .
git commit -m "Build React product explorer assignment"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

For later updates:

```bash
git add .
git commit -m "Add assignment screenshots and final checks"
git push
```

## Optional deployment

You can deploy the project using Vercel or Netlify:

- Build command: `npm run build`
- Output directory: `dist`

Configure a single-page application (SPA) fallback so direct visits to `/product/1` and `/cart` return `index.html`. Without this rewrite, refreshing a nested route may return a hosting 404.

## Notes and scope

- This is a frontend assignment, not a complete e-commerce backend. It has no login, payment gateway, order processing, or stock reservation.
- Product prices are displayed in USD because that is the currency represented by the sample API data.
- The cart is stored locally in the current browser. It is not synchronized between devices or users.
- Product data depends on the public DummyJSON service and an internet connection.
