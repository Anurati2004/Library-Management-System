# API Documentation

Base URL: `http://localhost:8080/api`

All request/response bodies are JSON. Dates use `yyyy-MM-dd` format.

---

## Books — `/api/books`

### Create a book
`POST /api/books`

Request body:
```json
{
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "isbn": "9780547928227",
  "category": "Fantasy",
  "publicationYear": 1937,
  "totalCopies": 5
}
```
Response `201 Created`:
```json
{
  "id": 1,
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "isbn": "9780547928227",
  "category": "Fantasy",
  "publicationYear": 1937,
  "totalCopies": 5,
  "availableCopies": 5
}
```

### Get all books
`GET /api/books` → `200 OK` → array of book objects.

### Get one book
`GET /api/books/{id}` → `200 OK` → single book object, or `404` if not found.

### Update a book
`PUT /api/books/{id}` — same body shape as create. `200 OK` on success.

### Delete a book
`DELETE /api/books/{id}` → `200 OK`:
```json
{ "message": "Book deleted successfully" }
```

### Search books
`GET /api/books/search?keyword=tolkien`
Matches (case-insensitive) against title, author, or category. → array of book objects.

---

## Members — `/api/members`

### Create a member
`POST /api/members`
```json
{
  "name": "Asha Rao",
  "email": "asha@example.com",
  "phone": "9876543210",
  "address": "12 Elm Street",
  "membershipDate": "2026-07-25"
}
```
`membershipDate` is optional on create — defaults to today. → `201 Created`.

### Get all members
`GET /api/members` → `200 OK` → array of member objects.

### Get one member
`GET /api/members/{id}` → `200 OK`, or `404`.

### Update a member
`PUT /api/members/{id}` — same body shape as create. → `200 OK`.

### Delete a member
`DELETE /api/members/{id}` → `200 OK`:
```json
{ "message": "Member deleted successfully" }
```

---

## Borrowing — `/api/borrow`

### Borrow a book
`POST /api/borrow`
```json
{
  "bookId": 1,
  "memberId": 1,
  "dueDays": 14
}
```
`dueDays` is optional, defaults to 14. → `200 OK`:
```json
{
  "id": 10,
  "bookId": 1,
  "bookTitle": "The Hobbit",
  "memberId": 1,
  "memberName": "Asha Rao",
  "borrowDate": "2026-07-25",
  "dueDate": "2026-08-08",
  "returnDate": null,
  "fineAmount": 0.0,
  "status": "BORROWED"
}
```
Errors: `404` if book/member not found, `409` if no copies are available.

### Return a book
`POST /api/borrow/return`
```json
{ "borrowRecordId": 10 }
```
→ `200 OK` with the updated record — `returnDate`, `fineAmount` (late days × 10), and
`status: "RETURNED"` filled in. `400` if the record was already returned.

### Full borrow history
`GET /api/borrow/history` → `200 OK` → array of all borrow records (borrowed + returned).

### Currently active loans
`GET /api/borrow/active` → `200 OK` → array of borrow records with `status: "BORROWED"`.

### History for one member
`GET /api/borrow/member/{memberId}` → `200 OK` → that member's borrow records.

---

## Error Response Format

Every error (validation, not-found, business rule) returns the same shape:

```json
{
  "timestamp": "2026-07-25T10:15:30",
  "status": 404,
  "error": "Not Found",
  "message": "Book not found with id: 5",
  "path": "/api/books/5",
  "fieldErrors": null
}
```

Validation failures additionally populate `fieldErrors`:
```json
{
  "timestamp": "2026-07-25T10:15:30",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/books",
  "fieldErrors": {
    "title": "Title is required",
    "totalCopies": "Total copies must be at least 1"
  }
}
```

| Status | Meaning |
|---|---|
| 400 | Validation error or invalid business request (e.g. duplicate ISBN, already returned) |
| 404 | Book / Member / BorrowRecord not found |
| 409 | No available copies to borrow |
| 500 | Unexpected server error |
