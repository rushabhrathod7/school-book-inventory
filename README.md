# School Book Inventory Management

This project is a simple **School Book Inventory Management module** focused on managing **Book Sets**.
A Book Set represents a group of books assigned to a particular **board, medium, class, and academic year**.

The goal of this module is to help admins create and manage book sets that schools typically use for a specific class and year.

---

## Tech Stack Used

### Backend

* Node.js
* Express.js
* PostgreSQL
* pg (node-postgres)

### Frontend

* React (Vite)
* Axios
* Tailwind CSS

---

## Setup Instructions

### Prerequisites

* Node.js
* PostgreSQL

---

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example`.

Run database scripts:

```bash
psql -U postgres -f database/schema.sql
psql -U postgres -f database/seed.sql
```

Start backend server:

```bash
npm run dev
```

Backend will run on `http://localhost:3000`.

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:5173`.

---

## APIs Implemented

### Create Book Set

```
POST /book-set/create
```

### Get Book Sets (with filters)

```
GET /book-set
GET /book-set?board_id=&medium_id=&class_id=&academic_year_id=
```

### Update Book Set

```
PUT /book-set/:id
```

### Delete Book Set

```
DELETE /book-set/:id
```

### Master Data (used by frontend dropdowns)

```
GET /book-set/master-data
```

---

## Admin Panel Flow

The frontend admin panel follows this flow:

1. Select Board, Medium, Class, and Academic Year
2. Enter Book Set name
3. Select books from the list
4. Save the book set
5. View existing book sets with included books

A simple preview is shown with the total number of books in each set.

---

## Design Decisions & Concepts

### Relational Database Design

The database is designed using a relational approach where each main entity (board, medium, class, academic year, books) has its own table.
Foreign keys are used to maintain relationships and ensure data consistency.

---

### Why Separate Book Set and Book Set Items

`book_sets` stores general information about the set, while `book_set_items` handles the list of books and quantities.

This separation makes it easier to:

* Add or remove books from a set
* Avoid repeating book data
* Keep the schema flexible

---

### CRUD Operations

* **Create:** Book sets and related books are created inside a database transaction
* **Read:** Book sets are fetched using joins and optional filters
* **Update:** Book set details and books are updated together using transactions
* **Delete:** Book sets are deleted using cascade delete to remove related books

---

### School Workflow Understanding

In real schools, book sets are usually defined per class and academic year.
This module follows that same workflow by linking each book set to board, medium, class, and year.
