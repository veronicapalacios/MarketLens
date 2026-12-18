# MarketLens

**Curated Shopping Experience**

MarketLens is a product catalogue application developed with Next.js. It allows users to browse products, search by name, filter by category and price, and access detailed product information.

Authenticated users can also edit and delete products. The application uses the public DummyJSON API and local storage to manage authentication sessions and preserve product changes in the browser.

## Features

- Product catalogue with initial data loading from a Server Component.
- Incremental Static Regeneration (ISR) with a 1-hour revalidation period.
- Product search by name.
- Filters by category and price range.
- Individual product detail pages.
- User authentication and logout.
- Product editing and deletion for authenticated users.
- Authentication session persistence using local storage.
- Local persistence of product edits and deletions.

## Technologies

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- DummyJSON API
- pnpm

## Getting Started

### Requirements

- Node.js 20.9 or later.
- pnpm.

### Installation

Clone the repository:

```bash
git clone https://github.com/veronicapalacios/MarketLens.git
cd MarketLens
```

Install the dependencies:

```bash
pnpm install
```

### Environment Variables

Create a `.env.local` file in the root directory and add the following variable:

```env
NEXT_PUBLIC_API_URL=https://dummyjson.com
```

The project includes an `.env.example` file as a reference.

### Run in Development

Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production

To create and run an optimized production build:

```bash
pnpm build
pnpm start
```

## Authentication

The application uses the test credentials provided by DummyJSON:

- **Username:** `emilys`
- **Password:** `emilyspass`

## API

MarketLens uses the public [DummyJSON API](https://dummyjson.com/docs) for authentication and product data.

The main endpoints used are:

- `POST /auth/login` – User authentication.
- `GET /products` – Retrieve the product catalogue.
- `GET /products/:id` – Retrieve product details.
- `PUT /products/:id` – Edit a product.
- `DELETE /products/:id` – Delete a product.

**Note:** DummyJSON simulates POST, PUT and DELETE operations. These changes are not permanently stored by the API. MarketLens uses local storage to preserve product edits and deletions in the browser.

## Technical Overview

The application uses the Next.js App Router and separates server-side data fetching from client-side interactions.

- **Server Components:** The home page loads the initial product catalogue, while the product detail page retrieves the selected product.
- **Client Components:** Used for the interactive catalogue, login, authentication and product management.
- **useState:** Manages form values, loading states, errors and product data.
- **useEffect:** Handles data fetching and session restoration.
- **useContext and useReducer:** Manage the global authentication state, including login, session restoration and logout.
- **useMemo:** Optimises the filtering and searching of products.
- **ISR:** The product catalogue is revalidated every hour.

## AI Usage

Claude and ChatGPT are used as support tools—primarily for understanding concepts and making optimal decisions by analyzing various options and highlighting their respective pros and cons. The suggestions were reviewed, adapted, and tested during development to ensure they would function correctly in accordance with the project requirements.

## Demo Video

**Video demonstration:** [Watch the MarketLens demo](https://youtu.be/8Qav6YZXHvA)

