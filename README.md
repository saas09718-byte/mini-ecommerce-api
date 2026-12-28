# Mini E-Commerce REST API
Express.js + MySQL API for users, categories and products. No authentication.

## Setup
1. `npm install`
2. Import the database: `mysql -u root -p < database.sql`
3. Copy `.env.example` to `.env` and set your MySQL password.
4. `npm start`, then import `postman_collection.json` into Postman.

## Architecture
- `server.js`: app setup, middleware, routers
- `config/database.js`: MySQL connection pool
- `middleware/`: request logger and JSON error handler
- `routes/`: one Express Router per module, with its validation
- `utils/`: shared CRUD builder and validators

## Database
One category has many products (`products.category_id` references `categories.id`). Users are independent.

## Endpoints
Each of `/api/users`, `/api/categories`, `/api/products` supports GET, GET `/:id`, POST, PUT `/:id`, DELETE `/:id`.
Products also support `?search=laptop` and `?category_id=1`.

| Module | Body (POST and PUT) |
|---|---|
| users | name, email |
| categories | name, description (optional) |
| products | name, price, stock, category_id, description and image (optional) |

PUT replaces the whole record, so send all fields.

Status codes: 200, 201, 400 (invalid input), 404 (not found), 409 (duplicate email or category in use), 500.
