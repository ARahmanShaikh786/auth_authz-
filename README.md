# JWT Authentication & Role-Based Authorization

A backend authentication and authorization system built using Node.js, Express.js, and JSON Web Tokens (JWT). This project demonstrates secure user authentication and role-based access control (RBAC) to protect API routes and restrict access to resources based on user roles.

## 🚀 Project Overview

This project implements JWT-based authentication and role-based authorization to ensure that only authenticated users can access protected resources and that specific routes are accessible only to users with the required roles.

It separates **Authentication** (verifying user identity) from **Authorization** (determining what a user is allowed to access).

## ✨ Key Features

- **JWT Authentication:** Token-based authentication for verifying user identity.
- **Role-Based Access Control (RBAC):** Restricts API access according to assigned user roles.
- **Protected Routes:** Secures API endpoints using authentication middleware.
- **Authorization Middleware:** Checks user roles before granting access to restricted routes.
- **Role-Specific Access:** Provides different levels of route access based on user roles.
- **Middleware-Based Architecture:** Keeps authentication and authorization logic modular and reusable.

## 🛠️ Tech Stack

- **Node.js** – JavaScript runtime.
- **Express.js** – Backend web framework.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling.
- **JSON Web Token (JWT)** – Token-based authentication.
- **JavaScript** – Backend development.
- **Postman** – API testing and validation.

## 🔐 Authentication & Authorization Flow

1. A user registers or logs in using their credentials.
2. The server verifies the user's credentials.
3. After successful authentication, a JWT is generated.
4. The client sends the JWT in the Authorization header when accessing protected routes.
5. Authentication middleware verifies the token and identifies the user.
6. Authorization middleware checks the user's assigned role.
7. Access is granted or denied depending on the required role for that route.

## 📂 Project Structure

```text
project/
│
├── controllers/
│   └── authController.js
│
├── models/
│   └── userModel.js
│
├── routes/
│   └── authRoutes.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── config/
│   └── db.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

*Note: The structure above is illustrative. Update filenames and folders to match your actual project.*

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/ARahmanShaikh786/auth_authz-.git
```

### 2. Navigate to the project directory

```bash
cd auth_authz-
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Start the server

```bash
npm start
```

## 🔑 API Authentication

Protected routes require a valid JWT in the request header.

```http
Authorization: Bearer <your_jwt_token>
```

The server validates the token through authentication middleware before allowing access to protected endpoints.

## 🧪 API Testing Using Postman

All API endpoints were tested using **Postman** to verify authentication and role-based authorization functionality.

Testing included:

- User authentication and JWT token generation.
- Accessing protected routes using valid JWT tokens.
- Verifying role-based access restrictions.
- Testing requests without authentication tokens.
- Checking access-denied responses for users without the required role.
- Validating API responses for successful and unauthorized requests.

**Testing Tool:** Postman

## 🎯 Learning Outcomes

Through this project, I explored and implemented:

- Token-based authentication using JWT.
- Authentication and authorization middleware.
- Role-based access control in REST APIs.
- Protected API routes.
- Middleware chaining and request handling.
- Backend API security fundamentals.
- API testing and validation using Postman.

## 🔮 Future Improvements

- Refresh token implementation.
- Fine-grained permission-based access control.
- Token expiration and revocation strategies.
- Improved security testing and error handling.
- Additional automated API testing.

## 👨‍💻 Author

**A. Rahman Shaikh**

GitHub: [ARahmanShaikh786](https://github.com/ARahmanShaikh786)

---

*This project was developed to strengthen my understanding of backend development, JWT authentication, API security, and role-based authorization.*
