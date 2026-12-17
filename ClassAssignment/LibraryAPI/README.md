# Library Management API

Node.js, Express.js, MongoDB, Mongoose

## Run
1. Install Node.js 20 or later and start MongoDB (local or Atlas).
2. `npm install`
3. Copy `.env.example` to `.env` and set `MONGO_URI`.
4. `npm start` (server runs at http://localhost:5000)

## Endpoints
| Method | Endpoint | Task |
|---|---|---|
| POST | /api/books | Add a book |
| GET | /api/books | Get all books |
| GET | /api/books/:id | Get one book |
| PUT | /api/books/:id | Update a book |
| DELETE | /api/books/:id | Delete a book |
| POST | /api/issues | Issue a book |
| GET | /api/issues | Get all issues with book details |
| PUT | /api/issues/:id/return | Return a book |

## Testing
Import `postman/LibraryAPI.postman_collection.json` into Postman and run the requests in order.
"Add book" and "Issue book" save their IDs automatically. Run "Delete book" last.
