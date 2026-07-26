# Library Management System

A full-stack Library Management System.

- **Backend:** Java 17, Spring Boot, Spring Data JPA (Hibernate), MySQL, Maven, REST APIs
- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios

No Spring Security / JWT / microservices / Docker / Redis / Kafka — deliberately kept simple
and beginner-friendly.

```
library-management-system/
├── library-backend/     Spring Boot REST API
└── library-frontend/    React + Tailwind UI
```

---

## 1. Prerequisites

Install these before you start:

| Tool | Version | Check with |
|---|---|---|
| Java JDK | 17+ | `java -version` |
| Maven | 3.8+ | `mvn -version` |
| MySQL | 8.x | `mysql --version` |
| Node.js | 18+ | `node -v` |
| npm | 9+ | `npm -v` |

---

## 2. Database Setup

1. Start MySQL and log in:
   ```bash
   mysql -u root -p
   ```
2. Create the database (the backend can also auto-create it, but it's good practice to do it yourself):
   ```sql
   CREATE DATABASE library_db;
   ```
3. Open `library-backend/src/main/resources/application.properties` and update the
   username/password to match your local MySQL setup:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=root
   ```

Tables are created automatically on startup (`spring.jpa.hibernate.ddl-auto=update`) — you don't
need to write any CREATE TABLE statements yourself.

---

## 3. Running the Backend

```bash
cd library-backend
mvn spring-boot:run
```

The API starts on **http://localhost:8080**.

To build a runnable jar instead:
```bash
mvn clean package
java -jar target/library-backend.jar
```

### Backend project structure

```
com.example.library
├── controller     REST endpoints (BookController, MemberController, BorrowController)
├── service        Business logic (BookService, MemberService, BorrowService)
├── repository     Spring Data JPA interfaces (BookRepository, MemberRepository, BorrowRecordRepository)
├── entity         JPA entities (Book, Member, BorrowRecord, BorrowStatus)
├── dto            Request/response objects with validation annotations
├── exception      Custom exceptions + GlobalExceptionHandler
└── config         CorsConfig (allows the React dev server to call the API)
```

Request flow: **Controller → Service → Repository → Entity → Database**, exactly as specified.

---

## 4. Running the Frontend

In a **second terminal**:

```bash
cd library-frontend
npm install
npm run dev
```

The app starts on **http://localhost:5173** and talks to the backend at
`http://localhost:8080/api` (configured in `src/services/api.js`).

### Frontend project structure

```
src/
├── components/   Navbar, Sidebar, Layout, Modal, Loader, ErrorMessage, SearchBar,
│                 Pagination, BookForm, MemberForm, BookTable, MemberTable, BorrowHistoryTable
├── pages/        Dashboard, Books, AddBook, EditBook, Members, AddMember, EditMember,
│                 BorrowBook, ReturnBook, BorrowHistory
├── services/     api.js (shared Axios instance), bookService.js, memberService.js, borrowService.js
├── App.jsx       Route definitions
└── main.jsx      React entry point
```

---

## 5. Using the App

1. Start MySQL → start the backend (`mvn spring-boot:run`) → start the frontend (`npm run dev`).
2. Open **http://localhost:5173**.
3. Go to **Books → Add Book** to create a few titles.
4. Go to **Members → Add Member** to register a member.
5. Go to **Borrow Book**, pick a book and member, confirm — this reduces the book's available
   copies by one.
6. Go to **Return Book**, mark the loan as returned — this restores the copy and calculates a
   late fine automatically if it's overdue (₹10 per day late).
7. Check **Borrow History** for the full log, and **Dashboard** for a summary.

---

## 6. Business Rules Implemented

- **Borrowing a book** checks that the member exists, the book exists, and at least one copy is
  available, then reduces `availableCopies` by 1 and creates a `BorrowRecord` with status `BORROWED`.
- **Returning a book** sets `returnDate`, increases `availableCopies` by 1, sets status to
  `RETURNED`, and calculates `fineAmount = lateDays × 10` (0 if returned on/before the due date).
- Deleting or reducing a book's `totalCopies` below what's currently on loan is rejected.
- Duplicate ISBNs and duplicate member emails are rejected.

---

## 7. Troubleshooting

| Problem | Fix |
|---|---|
| `Communications link failure` on backend startup | MySQL isn't running, or the port/credentials in `application.properties` are wrong |
| Frontend shows network errors | Make sure the backend is running on port 8080 before loading the frontend |
| CORS error in the browser console | Confirm the frontend is running on `http://localhost:5173` (the only origin allowed in `CorsConfig.java`) |
| `Table doesn't exist` | Make sure `library_db` exists and `spring.jpa.hibernate.ddl-auto=update` is set |

---

See `API_DOCUMENTATION.md` for the full list of REST endpoints.
