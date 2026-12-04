# Library Management System

A backend library management system built using **NestJS, Prisma ORM, TypeScript, and PostgreSQL**. The database is hosted on Supabase.

## Description

The Library Management System provides a structured backend for managing library users, book genres, and books.

It uses Prisma ORM to communicate with a PostgreSQL relational database and NestJS to build a scalable backend application.

## Technologies Used

- **NestJS:** Backend framework.
- **TypeScript:** Programming language.
- **Prisma ORM:** Database management and querying.
- **PostgreSQL:** Relational database.
- **Supabase:** Hosted PostgreSQL database.
- **Node.js:** JavaScript runtime.
- **JWT:** User authentication.
- **bcryptjs:** Password hashing.

## Database Schema

The database contains three main models:

### 1. User

Stores information about registered library users.

Fields include:
- id
- name
- email
- password
- role
- createdAt
- updatedAt

User roles are defined using an enum:
- PATRON
- LIBRARIAN

### 2. Genre

Stores book categories.

Fields include:
- id
- name
- description
- createdAt
- updatedAt

Each genre can be associated with multiple books.

### 3. Book

Stores information about books available in the library.

Fields include:
- id
- title
- author
- isbn
- publishedYear
- description
- totalCopies
- genreId
- createdAt
- updatedAt

Each book belongs to one genre through the `genreId` foreign key. The `totalCopies` field records the total number of copies of a book in the library.

## Schema Decisions

The database uses a relational design consisting of User, Genre, and Book models.

The relationship between Genre and Book is one-to-many: one genre can contain multiple books, while each book belongs to one genre.

Instead of storing genre information directly inside every book record, the system uses a separate Genre table and connects books through a foreign key.

This design was chosen for the following reasons:

1. **Reduced data duplication:** Genre names and descriptions are stored once instead of being repeated across multiple book records.
2. **Data consistency:** Updating a genre does not require updating every book associated with it.
3. **Referential integrity:** The foreign key ensures that every book references an existing genre.
4. **Maintainability:** Separating genres from books makes the database easier to manage and extend.

The User model uses a Role enum to restrict user roles to predefined values. Unique constraints on email, ISBN, and genre name prevent duplicate records.

## Project Structure

```text
library-management-system/
│
├── README.md
│
└── api/
    ├── prisma/
    │   ├── migrations/
    │   ├── schema.prisma
    │   └── seed.ts
    │
    ├── src/
    │   ├── auth/
    │   │   ├── decorators/
    │   │   ├── dto/
    │   │   ├── guards/
    │   │   ├── strategies/
    │   │   ├── auth.controller.ts
    │   │   ├── auth.module.ts
    │   │   └── auth.service.ts
    │   │
    │   ├── books/
    │   │   ├── dto/
    │   │   ├── books.controller.ts
    │   │   ├── books.module.ts
    │   │   └── books.service.ts
    │   │
    │   ├── genres/
    │   │   ├── dto/
    │   │   ├── genres.controller.ts
    │   │   ├── genres.module.ts
    │   │   └── genres.service.ts
    │   │
    │   ├── prisma/
    │   │   ├── prisma.module.ts
    │   │   └── prisma.service.ts
    │   │
    │   ├── app.module.ts
    │   ├── app.controller.ts
    │   ├── app.service.ts
    │   └── main.ts
    │
    ├── .env.example
    ├── package.json
    └── prisma.config.ts
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Veezy-de/library-management-system.git
```

### 2. Navigate into the API folder

```bash
cd library-management-system/api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file using `.env.example` as a template.

Configure the following variables:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secure_jwt_secret"
```

Never commit actual database credentials or secret keys to GitHub.

### 5. Apply database migrations

```bash
npx prisma migrate deploy
```

### 6. Generate Prisma Client

```bash
npx prisma generate
```

### 7. Seed the database

```bash
npx prisma db seed
```

The seed script creates four genres and sixteen sample books.

## Running the Application

Start the development server:

```bash
npm run start:dev
```

The application runs locally at:

```text
http://localhost:3000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and generate JWT access token |

### Genres

| Method | Endpoint | Description |
|---|---|---|
| POST | `/genres` | Create a genre |
| GET | `/genres` | Retrieve all genres |
| GET | `/genres/:id` | Retrieve a specific genre |
| PATCH | `/genres/:id` | Update a genre |
| DELETE | `/genres/:id` | Delete a genre |

### Books

| Method | Endpoint | Description |
|---|---|---|
| POST | `/books` | Create a book |
| GET | `/books` | Retrieve books |
| GET | `/books/:id` | Retrieve a specific book |
| PATCH | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

The books endpoint supports:
- Filtering by `genreId`.
- Searching by title or author.
- Pagination using `page` and `limit`.

Book creation, updating, and deletion require authentication and the LIBRARIAN role. Book retrieval endpoints are publicly accessible.

## Security

- Passwords are hashed using bcryptjs before being stored.
- JWT is used to authenticate users.
- Role-based access control distinguishes between PATRON and LIBRARIAN users.
- DTO validation ensures incoming request data follows the defined validation rules.

## Testing

Run unit tests:

```bash
npm run test
```

Run end-to-end tests:

```bash
npm run test:e2e
```

Generate test coverage:

```bash
npm run test:cov
```

## Observability

The application includes NestJS Observe integration for monitoring application performance, tracing requests, collecting metrics, and tracking errors.

Configuration can be provided through the `OBSERVE_APP_KEY` and `OBSERVE_APP_SECRET` environment variables.

## License

This project is developed as part of a library management system assignment.