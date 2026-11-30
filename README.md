# Commerce API — NestJS + PostgreSQL + Prisma

A medium-sized training/reference backend for an independent storefront and admin panel. No frontend included. The API uses EGP as its single assumed currency. Real-world product model names are used; prices, stock, customers, reviews, addresses and transactions are synthetic demonstration data, not actual customer records or verified retail prices.

## 1. Stack and architecture

- Node.js 22.12+ (Node 22 LTS or 24 LTS recommended), NestJS 11, TypeScript, PostgreSQL 17, Prisma 7.10.0 with the PostgreSQL driver adapter.
- Feature-based modules with DTO, controller, service and repository in each feature.
- JWT access and refresh tokens, RBAC, validation and Swagger UI.
- SQL is the initial schema and seed source of truth. No Prisma migration history is supplied.

```text
src/
  main.ts
  app.module.ts
  common/                 pagination, Prisma exception filter
  database/               shared Prisma module and service
  features/
    auth/
    products/
    categories/
    customers/
    addresses/
    cart/
    orders/
    reviews/
    dashboard/
prisma/schema.prisma
prisma.config.ts          Prisma CLI configuration
 database.sql
 compose.yaml
 .env.example
```

Each feature follows Controller → Service → Repository → Prisma → PostgreSQL. DTOs validate inbound data; the service exposes use cases; the repository owns database access and atomic transaction operations. For this compact implementation, checkout and order transition invariants are enforced inside transactional repository methods.

## 2. Database setup

Option A (Docker, from the project directory):

```bash
docker compose up -d db
docker compose logs db
```

The SQL is imported automatically on the first initialization of an empty volume. Existing volumes will not be reseeded. Use a fresh database if port 5432 is already in use, or modify the host port and DATABASE_URL accordingly.

Option B (existing PostgreSQL): create an empty database `commerce` owned by your database user. Then run:

```bash
psql -h localhost -U YOUR_USER -d commerce -v ON_ERROR_STOP=1 -f database.sql
```

Set the DATABASE_URL to match your credentials. The script creates the `shop` schema and tables with foreign keys, uniqueness, checks, indexes and reset sequences. Do not import into an existing populated shop schema. The script is transactional and deliberately does not drop tables.

### Dataset

| Table | Seed rows |
|---|---:|
| User | 121 (1 admin, 120 customers) |
| Category | 6 |
| Product | 60 |
| Address | 120 |
| CartItem | 90 |
| Order | 500 |
| OrderItem | 1,271 |
| Payment | 500 |
| Review | 200 |
| RefreshSession | 0 |

Relationships: User 1:N Address, Order, CartItem, Review, RefreshSession; Category 1:N Product; Product 1:N OrderItem, CartItem, Review; Order 1:N OrderItem and 1:0..1 Payment. Order items preserve purchase prices and orders preserve shipping address snapshots. Seed inventory represents the current stock after historical sales/reservations, rather than an inventory ledger.

## 3. Install and run

```bash
cp .env.example .env
npm install
npm run prisma:validate
npm run prisma:generate
```

Generate two different secrets (run twice):

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Replace both JWT secrets in `.env` with the generated values. The app rejects placeholder or short secrets. Then:

```bash
npm run build
npm run start:dev
```

API base URL: http://localhost:3000/api

Swagger UI: http://localhost:3000/docs

Swagger JSON: http://localhost:3000/docs-json

Use `npm run prisma:pull` to test the connection and print the introspected schema without overwriting the bundled schema. Do not run `prisma migrate reset` or `prisma db push` against this seeded database.

### Prisma 7 configuration and existing local database

If you already imported the SQL into `ecommerce_react`, reuse that database; do not import again. Set your local connection in `.env`, for example:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/ecommerce_react?schema=shop"
```

The Docker example remains the default in `.env.example`. Prisma CLI loads dotenv explicitly in `prisma.config.ts`; Nest loads the same environment through ConfigModule. The driver adapter explicitly receives the schema from the connection URL, defaulting to `shop`.

The generator creates TypeScript files in `src/generated/prisma/` (not committed or included in this ZIP). Run `npm run prisma:generate` after dependency installation or schema changes. Import PrismaClient and Prisma types from `generated/prisma/client` using the appropriate relative path. CommonJS is retained for NestJS via `moduleFormat = "cjs"`.

Before starting, verify the connection:

```bash
npm run prisma:pull
```

Migration from the original project: use a fresh extracted directory, copy your existing `.env`, and install the new dependencies. No SQL changes are necessary.

## 4. Test credentials

| Role | Email | Password |
|---|---|---|
| ADMIN | admin@example.test | Demo1234! |
| CUSTOMER | customer001@example.test | Demo1234! |
| CUSTOMER | customer002@example.test | Demo1234! |

Customer emails run through customer120@example.test. All demo accounts have the same training-only password. Never expose the seeded database publicly. Passwords use Node scrypt with a random salt for new registrations; seeded accounts use a shared demonstration salt.

## 5. API reference

All paths below are relative to `/api`. Public routes require no token. Other routes use `Authorization: Bearer <accessToken>`.

| Method | Path | Access | Purpose |
|---|---|---|---|
| POST | /auth/register | Public | Register customer and issue tokens |
| POST | /auth/login | Public | Issue tokens |
| POST | /auth/refresh | Refresh token | Rotate token pair |
| POST | /auth/logout | Refresh token | Revoke refresh session |
| GET | /auth/me | Authenticated | Current profile |
| GET | /products | Public | Search, paginate, filter active products |
| GET | /products/:id | Public | Active product details |
| GET | /products/admin | Admin | Include inactive products |
| POST | /products | Admin | Create product |
| PATCH | /products/:id | Admin | Edit product or stock |
| DELETE | /products/:id | Admin | Soft delete |
| GET | /categories | Public | Categories |
| POST | /categories | Admin | Create category |
| PATCH | /categories/:id | Admin | Update category |
| DELETE | /categories/:id | Admin | Delete unused category |
| GET | /customers | Admin | Paginated customer list |
| GET | /customers/:id | Admin | Customer details |
| PATCH | /customers/:id | Admin | Enable/disable customer |
| GET | /addresses | Customer | Own addresses |
| POST | /addresses | Customer | Create own address |
| PATCH | /addresses/:id | Customer | Update own address |
| DELETE | /addresses/:id | Customer | Delete own address |
| GET | /cart | Customer | Own cart |
| POST | /cart/items | Customer | Set item quantity (upsert) |
| DELETE | /cart/items/:productId | Customer | Remove cart item |
| DELETE | /cart | Customer | Clear cart |
| POST | /orders/checkout | Customer | Convert cart to COD order |
| GET | /orders/my | Customer | Own orders |
| GET | /orders | Admin | All orders |
| GET | /orders/:id | Owner/Admin | Order details |
| PATCH | /orders/:id/status | Admin | Advance order status |
| POST | /orders/:id/cancel | Customer | Cancel own pending order |
| GET | /reviews/product/:id | Public | Paginated product reviews |
| POST | /reviews | Customer | Review a delivered purchase |
| DELETE | /reviews/:id | Admin | Remove review |
| GET | /dashboard | Admin | Counts, delivered revenue, status breakdown, low stock |

Product queries: `?page=1&limit=20&search=Samsung&categoryId=1`. Paginated products, orders and customers return `{data,total,page,limit}`; reviews return an array. Decimal amounts serialize as strings to preserve precision. Dashboard `?from=2026-01-01` filters order metrics only; customers, products and low stock remain current totals.

## 6. Swagger walkthrough

1. Open `/docs`, execute POST `/api/auth/login` using an admin or customer credential.
2. Copy `accessToken` from the response, click Authorize and paste the raw token (Swagger adds `Bearer`).
3. Try an allowed endpoint. A customer accessing an admin-only route should receive 403.
4. Use POST `/api/auth/refresh` with `{ "refreshToken": "..." }`, then replace both tokens with the returned pair. Reusing the old refresh token should fail with 401.
5. Use POST `/api/auth/logout` with the current refresh token; subsequent refresh should fail.

Access lifetime is 15 minutes; refresh lifetime is seven days from issuance/rotation. Separate signing secrets and token type claims prevent cross-use. The database stores SHA-256 hashes of refresh tokens, not the tokens themselves. Rotation is atomic. The guard checks the current user's active status and role on every authenticated request. Logout revokes the supplied refresh session; already issued access tokens may remain valid until expiry. Refresh replay rejects the old token but does not revoke its successor or all sessions.

## 7. Example storefront flow

Login as customer001, then authorize Swagger. GET `/addresses` (seed address 1 belongs to this customer). POST `/cart/items`:

```json
{"productId": 1, "quantity": 2}
```

POST `/orders/checkout`:

```json
{"addressId": 1}
```

Checkout uses server-side product prices and a serializable database transaction: check address ownership, read cart, decrement available inventory, create order/items/payment, clear cart. Concurrent conflicts return 409; reload cart/order state before retrying. Admin can move PENDING → CONFIRMED → SHIPPED → DELIVERED, or cancel PENDING/CONFIRMED. Customers can cancel their own PENDING orders only. Cancellation restores inventory; delivery marks COD paid. Payment collection itself is not integrated with a gateway.

## 8. Frontend integration

Set storefront/admin API base to `http://localhost:3000/api`. The default allowed origins are ports 5173 and 3001; edit CORS_ORIGINS for other origins. Public product/catalog requests need no authorization. Attach the access token to authenticated requests. On 401 due to expiry, refresh once and retry once; serialize refresh calls so parallel requests do not reuse the rotated token. On refresh failure clear credentials and redirect to login. A 403 is not a refresh trigger. For a production browser application, prefer a hardened BFF or HttpOnly Secure cookie refresh-token design with CSRF protections; this example uses JSON token exchange for simplicity and Swagger testing. Do not store sensitive tokens in persistent browser storage without assessing XSS exposure.

## 9. Verification and limitations

The upgraded source was checked for TypeScript syntax and generated-client import paths. The SQL is unchanged from the original project. Full dependency installation, Prisma generation, database import and API execution were not possible in the authoring environment (npm registry DNS unavailable). Run Prisma validation, generation, build and smoke checks locally before relying on the application.

This is a functional starter design, not a production-certified deployment. Next steps: integration/e2e tests, rate limiting and login throttling, email verification/password reset, refresh-session cleanup and family replay detection, idempotency keys for checkout, observability, image/media management, product variants, shipping/tax/discount policies, payment gateway, inventory audit ledger, and production migrations. No admin/storefront UI, live payments or real personal data are supplied.
