# MiniTech

MiniTech is a PC components storefront built with React and Vite. Browse hardware, compare product details, explore PC and component bundles, and keep selected items in a shopping cart.

## Features

- Product catalog with PC components such as CPUs, graphics cards, motherboards, memory, storage, power supplies, and cooling
- Product detail pages with descriptions and specifications
- Featured products and special offers, including complete PCs and component bundles
- Shopping cart with quantity controls and a running total
- Cart contents saved in browser `localStorage`
- Responsive pages for the home page, catalog, product details, offers, cart, and about section

## Tech stack

- React 19
- React Router
- Vite
- Plain CSS

## Getting started

### Requirements

Install Node.js and npm.

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite prints the local URL in the terminal after the server starts.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
├── assets/       Product images and other static assets
├── components/   Shared UI, product cards, offer cards, and cart components
├── context/      Cart state and localStorage persistence
├── data/         Product and special offer data
├── pages/        Home, catalog, product, offer, cart, and about pages
└── style/        Page and component stylesheets
```

## Pages

| Path | Page |
| --- | --- |
| `/` | Home page and special offers |
| `/catalog` | Product catalog |
| `/product/:id` | Product details |
| `/offer/:id` | Special offer details |
| `/cart` | Shopping cart |
| `/about` | About MiniTech |

Product and offer data is stored locally in `src/data/`. The project currently provides a front-end shopping experience; no server-side checkout or payment flow is configured.

## License

No license has been specified yet.
