# Northstar — React Product Explorer

A modern, responsive product explorer built with React. The application retrieves product data from the DummyJSON API and provides product browsing, debounced search, category filtering, individual product details, and shopping cart management.

## Features

- **Product Listing:** Fetches and displays products with images, names, categories, ratings, and prices.
- **Search:** Searches products by title, description, and brand with a 500ms debounce.
- **Category Filtering:** Filters products by their respective categories.
- **Product Details:** Displays individual product information using dynamic routes.
- **Shopping Cart:** Supports adding products, removing products, and updating quantities.
- **Cart Management:** Uses Context API and `useReducer` for centralized state management.
- **Cart Persistence:** Saves cart information in browser `localStorage` and restores it after refreshing.
- **Responsive Design:** Provides an interface adaptable to desktop and mobile screens.
- **Error Handling:** Includes loading, error, retry, and empty-result states.

## Technologies

- React
- JavaScript (ES Modules)
- Vite
- React Router
- React Hooks and Custom Hooks
- Context API and useReducer
- DummyJSON REST API
- Browser localStorage
- Custom CSS

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- Internet connection

Check your installed versions:

```bash
node -v
npm -v
```

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/YOUR-USERNAME/northstar-product-explorer.git
```

**2. Navigate to the project directory**

```bash
cd northstar-product-explorer
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local URL displayed in the terminal, normally:

```text
http://localhost:5173
```

### Production Build

To generate and preview the production build:

```bash
npm run build
npm run preview
```

The production-ready files are generated in the `dist/` directory.

## Application Routes

| Route | Description |
|---|---|
| `/` | Product listing, search, and category filtering |
| `/product/:id` | Individual product details |
| `/cart` | Shopping cart and quantity management |

## API

Product information is retrieved from the public [DummyJSON Products API](https://dummyjson.com/products).

| Purpose | Endpoint |
|---|---|
| Product catalogue | `https://dummyjson.com/products?limit=0` |
| Individual product | `https://dummyjson.com/products/{id}` |

Product categories are generated dynamically from the retrieved catalogue.

## Screenshots

### Home — Product Listing

![Product Listing](./screenshots/01-home.png)

### Search and Category Filtering

![Search and Filtering](./screenshots/02-search-filter.png)

### Product Details

![Product Details](./screenshots/03-product-details.png)

### Shopping Cart

![Shopping Cart](./screenshots/04-cart.png)

## Live Demo

**[View Live Application](YOUR-VERCEL-OR-NETLIFY-DEPLOYMENT-URL)**

*Replace the placeholder with the deployed application URL once deployment is complete.*

## Project Structure

```text
product-explorer/
├── public/
├── screenshots/
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Notes

- Product data is retrieved from the public DummyJSON API and requires an internet connection.
- Product prices are displayed in USD, as provided by the API.
- Cart data is stored locally in the browser and is not synchronized across devices.
- The application is a frontend project and does not include authentication, payment processing, or backend order management.
