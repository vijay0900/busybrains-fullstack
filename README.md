# 🛒 BusyBrains Full Stack E-Commerce Application

## 🚀 Project Overview

This is a full stack e-commerce web application built using React + Spring Boot.
It allows users to browse products, add items to cart, and place orders securely.



## 🧠 Features

### 🔐 Authentication

* JWT-based Login & Register
* Secure password storage using BCrypt
* Protected routes in frontend

### 🛍️ Product Management

* View products (User & Admin)
* Add/Delete products (Admin only - RBAC)

### 🛒 Cart System

* Add to cart
* Increase quantity
* Remove items
* Persistent cart using localStorage

### 💳 Checkout & Orders

* Address input
* Payment method UI (UPI / Card / COD)
* Order placement
* Order history stored in database

### 🔍 Search

* Search products dynamically

### 🎨 UI Features

* Amazon-style product cards
* Hover effects & animations
* Responsive design



## 🏗️ Tech Stack

### Frontend

* React (Vite)
* Axios
* React Router

### Backend

* Spring Boot
* Spring Security
* JWT Authentication
* Spring Data JPA

### Database

* H2 Database


## 🔐 Security Features

* Password encryption using BCrypt
* JWT token-based authentication
* Role-Based Access Control (ADMIN / USER)


## 📂 Project Structure

busybrains/
 ├── backend (Spring Boot)
 ├── frontend (React)




## ⚙️ Setup Instructions

### Backend


cd busybrains
mvn spring-boot:run

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🔗 API Endpoints

### Auth

* POST /auth/register
* GET /auth/login

### Products

* GET /products
* POST /products (Admin)
* DELETE /products/{id} (Admin)

### Orders

* POST /orders
* GET /orders

---

## 👤 Roles

| Role  | Access          |
| ----- | --------------- |
| ADMIN | Manage products |
| USER  | View products   |

---

## 🧪 Testing

* Tested using Postman
* Frontend connected with backend APIs
* RBAC verified


## 📌 GitHub Repository

https://github.com/vijay0900/busybrains-fullstack


## 🙌 Author

Vijay


