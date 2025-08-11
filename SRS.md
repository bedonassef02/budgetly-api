# Personal Finance Tracker API - Software Requirements Specification (SRS)

## 1. Introduction

This document outlines the requirements for a Personal Finance Tracker API. The API will provide endpoints for managing user authentication, financial accounts, transactions, categories, and budgets. The goal is to create a secure and scalable backend service for a personal finance application.

## 2. Core Features

*   **User Authentication:** Secure user registration and login.
*   **Account Management:** Ability to add and manage multiple financial accounts (e.g., checking, savings, credit card).
*   **Transaction Tracking:** Record income and expenses with details like amount, date, description, and category.
*   **Category Management:** Create and manage custom spending categories.
*   **Budgeting:** Set monthly or weekly budgets for specific categories.
*   **Reporting:** Generate simple reports (e.g., spending by category, income vs. expense).

## 3. Data Models

### User
- `userId` (Primary Key)
- `username` (String, Unique)
- `email` (String, Unique)
- `password` (String, Hashed)
- `createdAt` (Timestamp)

### Account
- `accountId` (Primary Key)
- `userId` (Foreign Key)
- `accountName` (String)
- `accountType` (String, e.g., "Checking", "Savings")
- `balance` (Number)
- `createdAt` (Timestamp)

### Transaction
- `transactionId` (Primary Key)
- `accountId` (Foreign Key)
- `userId` (Foreign Key)
- `type` (String, "Income" or "Expense")
- `amount` (Number)
- `description` (String)
- `categoryId` (Foreign Key)
- `date` (Date)
- `createdAt` (Timestamp)

### Category
- `categoryId` (Primary Key)
- `userId` (Foreign Key)
- `name` (String)

### Budget
- `budgetId` (Primary Key)
- `userId` (Foreign Key)
- `categoryId` (Foreign Key)
- `amount` (Number)
- `period` (String, e.g., "Monthly", "Weekly")
- `startDate` (Date)
- `endDate` (Date)

## 4. API Endpoints

All endpoints will be prefixed with `/api`.

### Authentication (`/auth`)
- `POST /register`: Register a new user.
- `POST /login`: Log in a user and return a JWT.

### Accounts (`/accounts`)
- `GET /`: Get all accounts for the authenticated user.
- `POST /`: Create a new account.
- `GET /:id`: Get a specific account by ID.
- `PUT /:id`: Update an account.
- `DELETE /:id`: Delete an account.

### Transactions (`/transactions`)
- `GET /`: Get all transactions for the authenticated user (with filtering options).
- `POST /`: Add a new transaction.
- `GET /:id`: Get a specific transaction by ID.
- `PUT /:id`: Update a transaction.
- `DELETE /:id`: Delete a transaction.

### Categories (`/categories`)
- `GET /`: Get all categories for the authenticated user.
- `POST /`: Create a new category.
- `PUT /:id`: Update a category.
- `DELETE /:id`: Delete a category.

### Budgets (`/budgets`)
- `GET /`: Get all budgets for the authenticated user.
- `POST /`: Create a new budget.
- `GET /:id`: Get a specific budget by ID.
- `PUT /:id`: Update a budget.
- `DELETE /:id`: Delete a budget.

## 5. Technology Stack

- **Backend:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose or PostgreSQL with Sequelize (to be decided)
- **Authentication:** JSON Web Tokens (JWT)
