# VASARA

VASARA is a luxury Indian saree storefront and catalogue-management application. It brings together editorial product discovery, customer accounts, saved items, checkout, and an admin workspace for managing the catalogue and orders.

## What the project includes

- **Storefront:** A home page with a campaign hero, collections, editorial features, best sellers, bridal selections, trends, occasions, brand story, and an Instagram-style gallery.
- **Product discovery:** Saree listings, collection and bridal pages, product details, image galleries, colour and blouse-size selection, quantity controls, related products, and an optional 3D silk view.
- **Shopping:** Search, collection and price filters, sort options, a persistent cart drawer, wishlist, and a checkout flow.
- **Customer accounts:** Registration and sign-in, saved delivery addresses, order history, and account details.
- **Admin workspace:** Product and collection management, order-status updates, customer listing, and optional product-image uploads through Cloudinary.
- **API and database:** Express routes backed by MongoDB for catalogue, accounts, carts, wishlists, orders, addresses, and newsletter signups.
- **Payments:** Razorpay order creation and server-side payment verification. In non-production environments without Razorpay credentials, checkout offers a clearly marked preview-payment flow.
- **Brand presentation:** Ivory, burgundy, and champagne-gold styling, editorial typography, responsive layouts, and motion effects that respect reduced-motion preferences.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Editorial storefront and featured collections |
| `/sarees` | Product catalogue with collection, price, and sort controls |
| `/sarees/:slug` | Product details, variants, cart actions, and 3D view |
| `/collections` | All collections |
| `/collections/:slug` | Products in a collection |
| `/bridal` | Bridal and wedding selections |
| `/our-story` | Brand story |
| `/wishlist` | Saved products |
| `/checkout` | Address and payment flow; sign-in required |
| `/login`, `/register` | Customer authentication |
| `/account` | Addresses and order history |
| `/admin` | Admin catalogue and order workspace |
| `/support`, `/shipping`, `/privacy` | Store information pages |

## Technology

### Client

- React 19, TypeScript, and Vite
- React Router for page navigation
- Tailwind CSS 4 for styling
- Zustand with browser persistence for authentication, cart, wishlist, and UI state
- Axios for API requests
- GSAP, ScrollTrigger, and Lenis for scroll and entrance effects
- Framer Motion for page transitions
- Three.js, React Three Fiber, and Drei for the optional 3D silk presentation
- Lucide React for interface icons

### Server

- Node.js with ES modules
- Express 5
- MongoDB with Mongoose
- JWT authentication and bcryptjs password hashing
- express-validator for request validation
- Razorpay for online payments (optional in local development)
- Cloudinary for admin image uploads (optional)

## Project structure

```text
.
├── client/
│   ├── public/
│   │   ├── favicon.svg             # VASARA brand mark
│   │   └── images/                 # Local campaign and editorial photography
│   └── src/
│       ├── components/
│       │   ├── home/              # Home-page editorial sections
│       │   ├── layout/            # Navigation, footer, cart, search, page shell
│       │   ├── product/           # Product cards
│       │   ├── three/             # Optional 3D silk scene
│       │   └── ui/                # Shared buttons and section headings
│       ├── data/                  # Catalogue fallback data and API provider
│       ├── hooks/                 # Catalogue, commerce sync, animation hooks
│       ├── lib/                   # API client and class-name helper
│       ├── pages/                 # Route-level page components
│       ├── store/                 # Persisted Zustand stores
│       ├── App.tsx                # Routes and lazy page loading
│       ├── index.css              # Brand tokens and global styles
│       └── main.tsx               # React application entry point
├── design-system/
│   └── vasara/
│       └── MASTER.md              # Brand palette, typography, spacing, motion
├── server/
│   ├── src/
│   │   ├── middleware/            # Authentication and error handling
│   │   ├── models/                # Mongoose schemas
│   │   ├── routes/                # Auth, products, commerce, admin, newsletter
│   │   ├── index.js               # API setup and MongoDB connection
│   │   └── seed.js                # Demo accounts, collections, and products
│   └── .env.example               # Server configuration template
├── package.json                  # Root development, seed, and build scripts
└── README.md
```

The product catalogue has six seeded collections—Kanjivaram, Banarasi, Bridal, Organza, Designer, and Festive—and twelve sample sarees. Local photography is served from `client/public/images`; some catalogue photographs use remote Unsplash URLs and therefore require an internet connection.

## API overview

All endpoints are prefixed with `/api`. Protected routes require a bearer token from sign-in.

| Area | Routes |
| --- | --- |
| Health | `GET /api/health` |
| Catalogue | `GET /products`, `GET /products/categories`, `GET /products/:slug` |
| Authentication | `POST /auth/register`, `POST /auth/login`, `GET /auth/me` |
| Addresses | `GET /auth/addresses`, `POST /auth/address`, `PATCH /auth/address/:id`, `DELETE /auth/address/:id` |
| Cart and wishlist | `GET` / `PUT /cart`, `GET` / `PUT /wishlist` |
| Orders and payment | `GET /orders/mine`, `POST /payments/create-order`, `POST /payments/verify` |
| Newsletter | `POST /newsletter` |
| Admin | Products and categories: `GET`, `POST`, `PATCH`, `DELETE`; orders: `GET`, `PATCH`; customers: `GET`; uploads: `POST` |

Cart, wishlist, order, payment, and address endpoints require authentication. Every `/admin` endpoint additionally requires the admin role. Product prices and stock are checked by the server during checkout.

## Requirements

- Node.js **20.19+** or **22.12+** (required by the Vite version in this project)
- npm
- MongoDB, running locally or available through a MongoDB connection URI

Razorpay credentials are only needed for real online payments. Cloudinary credentials are only needed for admin image uploads.

## Run locally

Open two terminals from the project root.

### 1. Install dependencies and configure the API

In PowerShell:

```powershell
npm install --prefix client
npm install --prefix server
if (-not (Test-Path .\server\.env)) {
    Copy-Item .\server\.env.example .\server\.env
}
```

Edit `server/.env` if MongoDB is not using the local default URI. Start MongoDB before seeding the catalogue.

### 2. Seed demo data

From the project root:

```powershell
npm run seed
```

The seed script inserts the demo accounts, six collections, and twelve sample products when they do not already exist. It does not overwrite existing records.

### 3. Start the API

From the project root:

```powershell
npm run dev:server
```

The API normally listens on `http://localhost:5000`. Check `http://localhost:5000/api/health` for a health response.

### 4. Start the storefront

In a second terminal, from the project root:

```powershell
npm run dev
```

Open the URL Vite prints, normally `http://localhost:5173`. If that port is already in use, Vite selects and prints another available port. The development server proxies `/api` requests to `http://localhost:5000`.

### Demo accounts

The seed script creates these accounts if they do not already exist:

| Role | Email | Password |
| --- | --- | --- |
| Customer | `guest@vasara.in` | `vasara123` |
| Admin | `admin@vasara.in` | `vasara123` |

These are local demonstration credentials only. Replace them and set a strong `JWT_SECRET` before deploying anywhere accessible to others.

## Environment variables

Configure these in `server/.env`:

| Variable | Purpose |
| --- | --- |
| `PORT` | API port; defaults to `5000` |
| `MONGODB_URI` | MongoDB connection string; defaults to `mongodb://127.0.0.1:27017/vasara` |
| `JWT_SECRET` | JWT signing secret; production requires at least 32 characters |
| `CLIENT_ORIGIN` | Allowed client origin for credentialed CORS requests |
| `RAZORPAY_KEY_ID` | Razorpay public key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay server-side secret |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `NODE_ENV` | Set to `production` for production safeguards |

Keep `server/.env` private and do not commit real credentials. In production, configure a strong random `JWT_SECRET`, a real `CLIENT_ORIGIN`, and payment credentials. Preview payments are disabled in production.

## Useful commands

Run these from the project root:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite client |
| `npm run dev:server` | Start the API in watch mode |
| `npm run seed` | Insert demo data into MongoDB |
| `npm run build` | Type-check and build the client |
| `npm run lint --prefix client` | Lint client source with Oxlint |

The server package currently has no automated test script. The client production build includes the TypeScript project check.

## Data and payment behavior

- The client starts with local catalogue data and replaces it with API results when available.
- Signed-in cart and wishlist contents are synchronized with MongoDB; browser-persisted state also supports the local storefront experience.
- The server determines checkout totals from catalogue prices and checks product variants and stock before creating an order.
- Without Razorpay keys, local non-production checkout creates a preview order. It does not collect or process real money.
- With Razorpay configured, the server verifies the payment signature and confirms the captured payment with Razorpay before marking the order paid.
- Newsletter signup stores a normalized email address in MongoDB; no email campaign is sent by this application.
- Admin image uploads require valid Cloudinary credentials.

## Deployment notes

This repository contains the client and API source, but does not include a production hosting setup. Before using it for a live store, configure production hosting and API routing, payment and image-upload credentials, strong account credentials, and reviewed customer-support, shipping, returns, and privacy information. The support and policy page copy is currently static storefront content.
