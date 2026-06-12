# 💰 FinTrack Pro - Full Stack Expense & Budget Manager

A secure full-stack expense and budget management application built using **React.js**, **Spring Boot**, **Spring Security**, **JWT**, and **MySQL**. The application enables users to manage expenses, track budgets, analyze spending patterns, and gain financial insights through interactive dashboards.

---

## 🚀 Features

### 🔐 Authentication & Security

* JWT-based Authentication
* Role-Based Access Control (User/Admin)
* Protected Routes and APIs
* Password Encryption using Spring Security

### 💵 Expense Management

* Add, View, Search, and Delete Expenses
* Category-Based Filtering
* Pagination Support
* Real-Time User Feedback

### 📊 Budget Management

* Create Monthly Budgets
* Track Budget Utilization
* Monitor Remaining Budget

### 📈 Analytics Dashboard

* Monthly Expense Summary
* Category-Wise Spending Breakdown
* Financial Insights and Reports

### 👤 User Management

* User Profile Management
* Update Personal Information
* Admin User Management Module

### 🎨 Responsive UI

* Mobile-Friendly Design
* Reusable React Components
* Custom Hooks
* Tailwind CSS Styling

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Axios
* React Router DOM

### Backend

* Spring Boot
* Spring Security
* JWT Authentication
* Spring Data JPA
* Hibernate
* MySQL

---

## 📂 Project Structure

```text
FinTrack-Pro
│
├── Backend
│   └── fintrackpro
│
├── Frontend
│   └── fintrack-frontend
│
└── README.md
```

---

## ⚙️ Environment Variables

### Backend (.env)

```env
DB_URL=jdbc:mysql://localhost:3306/fintrackpro
DB_USERNAME=your_username
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

### Frontend (.env)

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

---

## 🔧 Backend Setup

```bash
cd Backend/fintrackpro

mvn clean install

mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

---

## 💻 Frontend Setup

```bash
cd Frontend/fintrack-frontend

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 🔑 API Highlights

### Authentication

* POST /api/auth/register
* POST /api/auth/login

### Users

* GET /api/users/me
* PUT /api/users/update

### Expenses

* GET /api/expenses
* POST /api/expenses
* DELETE /api/expenses/{id}

### Budgets

* GET /api/budgets
* POST /api/budgets

### Analytics

* GET /api/analytics/summary
* GET /api/analytics/category-breakdown

### Admin

* GET /api/admin
* DELETE /api/admin/{id}
* PUT /api/admin/{id}/make-admin

---

## ✨ Key Learning Outcomes

* Spring Security & JWT Authentication
* REST API Development
* Role-Based Authorization
* React Hooks & Custom Hooks
* State Management
* JPA/Hibernate ORM
* MySQL Database Design
* Pagination & Filtering
* Exception Handling
* Full-Stack Application Development

---

## 🔮 Future Enhancements

* Export Reports as PDF
* Export Reports as CSV
* Recurring Expenses
* Email Notifications
* Financial Goal Tracking
* Cloud Deployment (AWS)

---

## 👨‍💻 Author

**Prashant Yadav**

GitHub: https://github.com/Prashant-yadav-code

---

⭐ If you found this project useful, feel free to star the repository.
