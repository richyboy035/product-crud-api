# Product CRUD API

A RESTful Product CRUD API built with **Node.js and Express.js**.

This project was developed as part of a backend development assignment to demonstrate how to create, retrieve, update, and delete products using REST API principles.

## Features

- Create a new product
- Retrieve all products
- Retrieve a single product by ID
- Update an existing product
- Delete a product
- Validate incoming product data
- Handle errors using appropriate HTTP status codes
- Store products using in-memory storage (JavaScript arrays)

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Thunder Client

## Installation

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate into the project folder:

   ```bash
   cd product-crud-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node server.js
   ```

The API runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create a product |
| GET | `/products` | Retrieve all products |
| GET | `/products/:id` | Retrieve a product by ID |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

## Product Data Format

Example JSON request:

```json
{
  "name": "Samsung Galaxy S25",
  "price": 850000,
  "description": "Samsung smartphone"
}
```

## Testing

All API endpoints were tested using Thunder Client in Visual Studio Code.

## Storage

This project uses in-memory storage through a JavaScript array. Product data is temporary and resets whenever the server restarts.

## Author

Backend Development Assignment

**Project:** Product CRUD API