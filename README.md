# MERN MySQL Auth CRUD

A full-stack web application built with Node.js, Express.js, React.js, and MySQL featuring user authentication and a dashboard with full CRUD operations.

---

## Tech Stack

**Backend:**
- Node.js + Express.js
- MySQL (via mysql2)
- bcryptjs — Password hashing
- JSON Web Tokens (JWT) — Authentication
- Nodemailer — Password reset emails

**Frontend:**
- React.js
- Tailwind CSS
- Axios
- React Router

---

## Project Structure

```
mern-mysql-auth-crud/
├── backend/
│   ├── config/db.js
│   ├── controllers/authController.js
│   ├── controllers/itemController.js
│   ├── middleware/auth.js
│   ├── middleware/errorHandler.js
│   ├── routes/authRoutes.js
│   ├── routes/itemRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   ├── .gitignore
│   └── package.json
├── database.sql
├── screenshots/
└── README.md
```

---

## MySQL Database Setup

1. Make sure MySQL server is running
2. Open MySQL Workbench, phpMyAdmin, or terminal
3. Run the SQL schema file:

```bash
mysql -u root -p < database.sql
```

Or manually run the contents of `database.sql` in MySQL Workbench.

4. Verify tables were created:

```sql
USE mern_auth_db;
SHOW TABLES;
DESCRIBE users;
DESCRIBE items;
```

---

## Backend Setup

1. Navigate to the backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file by copying the example:

```bash
cp .env.example .env
```

4. Update `.env` with your credentials:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mern_auth_db
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
CLIENT_URL=http://localhost:5173
```

5. Start the backend server:

```bash
npm run dev
```

Backend runs on: `http://localhost:5000`

---

## Frontend Setup

1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the frontend:

```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## API Endpoints

### Auth Routes — `/api/auth`

| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login user | No |
| POST | `/api/auth/forgot-password` | Send password reset email | No |
| POST | `/api/auth/reset-password` | Reset password with token | No |
| GET | `/api/auth/me` | Get current logged-in user | Yes |

### Items Routes — `/api/items`

| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| GET | `/api/items` | Get all items for logged-in user | Yes |
| GET | `/api/items/:id` | Get single item by ID | Yes |
| POST | `/api/items` | Create new item | Yes |
| PUT | `/api/items/:id` | Update item | Yes |
| DELETE | `/api/items/:id` | Delete item | Yes |
| GET | `/api/items/stats` | Get dashboard statistics | Yes |

### Auth Header (Protected Routes)

```
Authorization: Bearer <your_jwt_token>
```

---

## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Register Page
![Register Page](screenshots/register.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### CRUD Operations
![CRUD Operations](screenshots/crud-operations.png)

### MySQL Database
![MySQL Database](screenshots/mysql-database.png)

---

## Features

- User registration and login
- JWT-based authentication
- Password reset via email (Nodemailer)
- Protected dashboard routes
- Full CRUD operations on items
- Dashboard statistics (total, active, pending, completed)
- MySQL relational database with foreign keys
- SQL injection prevention using parameterized queries
- Global error handling