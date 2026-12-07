# Cart, Order & Checkout API

A modular Node.js, Express, and MongoDB backend API implementing shopping cart management, atomic inventory deduction, and order checkout workflows.

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/products` | List all available products |
| `POST` | `/api/cart/items` | Add item to cart with stock validation |
| `GET` | `/api/cart/:userId` | Get user cart with server-side `totalAmount` |
| `PATCH` | `/api/cart/:userId/items/:productId` | Update item quantity in cart |
| `DELETE` | `/api/cart/:userId/items/:productId` | Remove item from cart |
| `POST` | `/api/orders/checkout` | Validate stock, deduct inventory, create order & clear cart |
| `GET` | `/api/orders/:userId` | Get user's order history |

## Key Backend Concepts Used
- **Price Snapshot in Orders:** `Order` stores `name` and `price` at checkout time so future product price changes do not alter past order bills.
- **Atomic Stock Deduction:** Uses MongoDB conditional query (`stock: { $gte: quantity }`) with `$inc` to prevent negative stock during concurrent checkouts.
- **Server-Side Calculation:** `totalAmount` is always computed on the backend rather than trusting client-sent totals.