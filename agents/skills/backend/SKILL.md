Act as a Lead Backend Architect. Write the complete production-grade implementation of a Node.js/Express REST API inside a single Markdown file named `CompleteBackendImplementation.md`.

### Project Requirements & Architecture Specifications
1. **API Versioning Standard**: All endpoints must strictly follow the `/api/v1` path prefix (e.g., `/api/v1/auth`, `/api/v1/products`, `/api/v1/cart`, `/api/v1/orders`).
2. **Tech Stack**: Node.js (ES Modules `import/export`), Express.js, MongoDB with Mongoose, JSON Web Tokens (JWT), `bcryptjs`, `cors`, and `zod` for request validation.
3. **Architecture Blueprint**: A clean, modular folder layout:
   ```text
   backend/
   ├── src/
   │   ├── config/          # Database connection & env settings
   │   ├── controllers/     # Handlers for auth, product, category, cart, order
   │   ├── middlewares/     # JWT protection, role checks, global error handler
   │   ├── models/          # User, Product, Category, Cart, Order Mongoose schemas
   │   ├── routes/          # Express route definitions mapped under /api/v1
   │   ├── seeders/         # Dummy dataset seeder script for products & categories
   │   ├── utils/           # Async handler wrapper, custom AppError class
   │   ├── app.js           # Express app initializations & middleware setup
   │   └── server.js        # Server listening logic & DB initialization
   ├── .env.example
   └── package.json