# Product CRUD REST API

REST API for managing products, built with Express, MongoDB, and Mongoose.

## Contents

- [Run locally](#run-locally)
- [Base URL](#base-url)
- [Product fields](#product-fields)
- [Endpoints](#endpoints)
- [Error responses](#error-responses)

## Run locally

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Make sure MongoDB is running and configure `.env` in this directory:

   ```env
   PORT=3005
   MONGO_URI=mongodb://localhost:27017/test6
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

## Base URL

```text
http://localhost:3005/api/v1
```

Send and expect JSON. For requests with a body, set:

```http
Content-Type: application/json
```

## Product fields

| Field              | Type             | Required on create | Description                                                 |
| ------------------ | ---------------- | ------------------ | ----------------------------------------------------------- |
| `name`             | string           | Yes                | Product name                                                |
| `description`      | string           | No                 | Full product description                                    |
| `shortDescription` | string           | Yes                | Short product description                                   |
| `brand`            | string           | Yes                | Brand name                                                  |
| `category`         | string           | Yes                | Product category                                            |
| `price`            | number           | Yes                | Product price; must be at least `0` in the schema           |
| `discountPrice`    | number           | No                 | Discounted price; must be at least `0`                      |
| `currency`         | string           | Yes                | Currency code; schema default is `INR`                      |
| `variants`         | array            | No                 | Each variant includes `size`, `color`, `stock`, and `price` |
| `tags`             | array of strings | No                 | Product tags                                                |
| `status`           | string           | No                 | `draft`, `active`, or `archived`; defaults to `draft`       |
| `isDeleted`        | boolean          | No                 | Soft-delete flag; defaults to `false`                       |

Mongoose adds `_id`, `createdAt`, `updatedAt`, and `__v`. Each variant also has an `_id`.

> The create endpoint currently requires `currency` even though the schema defines a default. It also rejects `price: 0` because of its required-field check.

## Endpoints

### 1. Create a product

**POST** `/products`

Request body:

```json
{
  "name": "Classic Cotton T-Shirt",
  "description": "Comfortable everyday cotton T-shirt for casual wear.",
  "shortDescription": "Premium cotton casual T-shirt",
  "brand": "UrbanWear",
  "category": "Clothing",
  "price": 999,
  "discountPrice": 799,
  "currency": "INR",
  "variants": [
    {
      "size": "M",
      "color": "Blue",
      "stock": 50,
      "price": 799
    },
    {
      "size": "L",
      "color": "Black",
      "stock": 30,
      "price": 799
    }
  ],
  "tags": ["cotton", "casual", "t-shirt"],
  "status": "active",
  "isDeleted": false
}
```

Success response — **201 Created**:

```json
{
  "success": true,
  "data": {
    "_id": "6b2b919e60d9cb4c9b66e096",
    "name": "Classic Cotton T-Shirt",
    "description": "Comfortable everyday cotton T-shirt for casual wear.",
    "shortDescription": "Premium cotton casual T-shirt",
    "brand": "UrbanWear",
    "category": "Clothing",
    "price": 999,
    "discountPrice": 799,
    "currency": "INR",
    "variants": [
      {
        "_id": "6b2b919e60d9cb4c9b66e097",
        "size": "M",
        "color": "Blue",
        "stock": 50,
        "price": 799
      },
      {
        "_id": "6b2b919e60d9cb4c9b66e098",
        "size": "L",
        "color": "Black",
        "stock": 30,
        "price": 799
      }
    ],
    "tags": ["cotton", "casual", "t-shirt"],
    "status": "active",
    "isDeleted": false,
    "createdAt": "2026-12-23T09:17:18.105Z",
    "updatedAt": "2026-12-23T09:17:18.105Z",
    "__v": 0
  }
}
```

MongoDB generates the document and variant IDs and timestamps; values above are examples.

### 2. Get all products

**GET** `/products`

No request body. Returns products where `isDeleted` is `false`.

Success response — **200 OK**:

```json
{
  "success": true,
  "data": {
    "count": 1,
    "products": [
      {
        "_id": "6b2b919e60d9cb4c9b66e096",
        "name": "Classic Cotton T-Shirt",
        "description": "Comfortable everyday cotton T-shirt for casual wear.",
        "shortDescription": "Premium cotton casual T-shirt",
        "brand": "UrbanWear",
        "category": "Clothing",
        "price": 999,
        "discountPrice": 799,
        "currency": "INR",
        "variants": [
          {
            "_id": "6b2b919e60d9cb4c9b66e097",
            "size": "M",
            "color": "Blue",
            "stock": 50,
            "price": 799
          }
        ],
        "tags": ["cotton", "casual", "t-shirt"],
        "status": "active",
        "isDeleted": false,
        "createdAt": "2026-12-23T09:17:18.105Z",
        "updatedAt": "2026-12-23T09:17:18.105Z",
        "__v": 0
      }
    ]
  }
}
```

### 3. Search products

**GET** `/products/search`

Search parameters are optional and can be combined:

| Query parameter | Matching behavior              |
| --------------- | ------------------------------ |
| `brand`         | Case-insensitive partial match |
| `category`      | Case-insensitive partial match |
| `price`         | Exact match                    |

Examples:

```text
GET /products/search?brand=UrbanWear
GET /products/search?category=Clothing
GET /products/search?brand=UrbanWear&category=Clothing&price=999
```

No request body. Search excludes soft-deleted products.

Success response — **200 OK** (same structure as Get all products):

```json
{
  "success": true,
  "data": {
    "count": 1,
    "products": [
      {
        "_id": "6b2b919e60d9cb4c9b66e096",
        "name": "Classic Cotton T-Shirt",
        "description": "Comfortable everyday cotton T-shirt for casual wear.",
        "shortDescription": "Premium cotton casual T-shirt",
        "brand": "UrbanWear",
        "category": "Clothing",
        "price": 999,
        "discountPrice": 799,
        "currency": "INR",
        "variants": [
          {
            "_id": "6b2b919e60d9cb4c9b66e097",
            "size": "M",
            "color": "Blue",
            "stock": 50,
            "price": 799
          }
        ],
        "tags": ["cotton", "casual", "t-shirt"],
        "status": "active",
        "isDeleted": false,
        "createdAt": "2026-12-23T09:17:18.105Z",
        "updatedAt": "2026-12-23T09:17:18.105Z",
        "__v": 0
      }
    ]
  }
}
```

The returned `count` and products depend on the database contents and query.

### 4. Get a product by ID

**GET** `/products/:id`

Example:

```text
GET /products/6b2b919e60d9cb4c9b66e096
```

No request body. Soft-deleted products are not returned.

Success response — **200 OK**:

```json
{
  "success": true,
  "data": {
    "_id": "6b2b919e60d9cb4c9b66e096",
    "name": "Classic Cotton T-Shirt",
    "description": "Comfortable everyday cotton T-shirt for casual wear.",
    "shortDescription": "Premium cotton casual T-shirt",
    "brand": "UrbanWear",
    "category": "Clothing",
    "price": 999,
    "discountPrice": 799,
    "currency": "INR",
    "variants": [
      {
        "_id": "6b2b919e60d9cb4c9b66e097",
        "size": "M",
        "color": "Blue",
        "stock": 50,
        "price": 799
      },
      {
        "_id": "6b2b919e60d9cb4c9b66e098",
        "size": "L",
        "color": "Black",
        "stock": 30,
        "price": 799
      }
    ],
    "tags": ["cotton", "casual", "t-shirt"],
    "status": "active",
    "isDeleted": false,
    "createdAt": "2026-12-23T09:17:18.105Z",
    "updatedAt": "2026-12-23T09:17:18.105Z",
    "__v": 0
  }
}
```

### 5. Update a product

**PUT** `/products/:id`

Send the fields you want to update:

```json
{
  "price": 9000,
  "discountPrice": 500
}
```

Success response — **200 OK**:

```json
{
  "success": true,
  "data": {
    "_id": "6b2b919e60d9cb4c9b66e096",
    "name": "Classic Cotton T-Shirt",
    "description": "Comfortable everyday cotton T-shirt for casual wear.",
    "shortDescription": "Premium cotton casual T-shirt",
    "brand": "UrbanWear",
    "category": "Clothing",
    "price": 9000,
    "discountPrice": 500,
    "currency": "INR",
    "variants": [
      {
        "_id": "6b2b93d327aad71ff491ed82",
        "size": "M",
        "color": "Blue",
        "stock": 50,
        "price": 799
      },
      {
        "_id": "6b2b93d327aad71ff491ed83",
        "size": "L",
        "color": "Black",
        "stock": 30,
        "price": 799
      }
    ],
    "tags": ["cotton", "casual", "t-shirt"],
    "status": "active",
    "isDeleted": false,
    "createdAt": "2026-12-23T09:17:18.105Z",
    "updatedAt": "2026-12-23T09:26:43.292Z",
    "__v": 0
  }
}
```

### 6. Delete a product

**DELETE** `/products/:id`

Example:

```text
DELETE /products/6b2b919e60d9cb4c9b66e096
```

No request body. This is a soft delete: the product remains in MongoDB with `isDeleted: true` and is excluded from list and search results.

Success response — **200 OK**:

```json
{
  "success": true,
  "data": {
    "_id": "6b2b919e60d9cb4c9b66e096",
    "name": "Classic Cotton T-Shirt",
    "description": "Comfortable everyday cotton T-shirt for casual wear.",
    "shortDescription": "Premium cotton casual T-shirt",
    "brand": "UrbanWear",
    "category": "Clothing",
    "price": 9000,
    "discountPrice": 500,
    "currency": "INR",
    "variants": [
      {
        "_id": "6b2b93d327aad71ff491ed82",
        "size": "M",
        "color": "Blue",
        "stock": 50,
        "price": 799
      },
      {
        "_id": "6b2b93d327aad71ff491ed83",
        "size": "L",
        "color": "Black",
        "stock": 30,
        "price": 799
      }
    ],
    "tags": ["cotton", "casual", "t-shirt"],
    "status": "active",
    "isDeleted": true,
    "createdAt": "2026-12-23T09:17:18.105Z",
    "updatedAt": "2026-12-23T10:02:22.901Z",
    "__v": 1
  }
}
```

## Error responses

Missing required create fields return **400 Bad Request**:

```json
{
  "success": false,
  "message": "Name, shortDescription, brand, category, price, and currency are required fields."
}
```

A product that does not exist (or has been soft-deleted) returns **404 Not Found**:

```json
{
  "success": false,
  "message": "Product not found"
}
```

Caught database, validation, or other server errors currently return **500 Internal Server Error**:

```json
{
  "success": false,
  "message": "Error details"
}
```
