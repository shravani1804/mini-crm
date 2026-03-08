# Mini CRM System

A full-stack **Client Lead Management System (Mini CRM)** built using the **MERN stack** as part of **Future Interns – Full Stack Web Development Task 2 (2026)**.

This application helps businesses manage incoming leads from website contact forms, track their status, add follow-up notes, and analyze lead conversions through a dashboard.

---

# Project Overview

Businesses receive many leads from websites, marketing campaigns, and referrals.  
This project provides a simple **CRM dashboard** where an admin can:

- View incoming leads
- Track their progress
- Add follow-up notes
- Convert leads into clients
- Analyze lead statistics

The goal of this project is to understand how **real-world client management systems work**.

---

# Features

### Admin Authentication
- Secure admin login
- JWT based authentication
- Protected dashboard routes

### Lead Management
- Add new leads
- Edit lead details
- Delete leads
- Update lead status
- Add follow-up notes

### Lead Status Tracking
Leads can move through the pipeline:

```
New → Contacted → Converted → Rejected
```

### Search and Filtering
- Search leads by name or email
- Filter leads by status
- Reset filters to view all leads

### Dashboard Analytics
- Total leads overview
- Conversion rate indicator
- Bar chart visualization
- Doughnut chart visualization

---

# Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Chart.js
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt

---

# Project Structure

```
mini-crm
│
├── backend
│   ├── models
│   ├── routes
│   ├── middleware
│   └── server.js
│
├── frontend
│   ├── components
│   ├── pages
│   ├── App.js
│   └── index.js
│
└── README.md
```

---

# Installation Guide

## 1. Clone the Repository

```
git clone https://github.com/shravani1804/mini-crm.git
cd mini-crm
```

---

# Backend Setup

```
cd backend
npm install
node server.js
```

Backend server will run on:

```
http://localhost:5001
```

---

# Frontend Setup

```
cd frontend
npm install
npm start
```

Frontend will run on:

```
http://localhost:3000
```

---

# API Endpoints

### Authentication

```
POST /api/auth/register
POST /api/auth/login
```

### Leads

```
GET /api/leads
POST /api/leads
PUT /api/leads/:id
DELETE /api/leads/:id
POST /api/leads/:id/notes
```

### Analytics

```
GET /api/leads/analytics
```

---

# Learning Outcomes

Through this project I learned:

- Building full-stack applications using the MERN stack
- Creating REST APIs with Express
- Implementing JWT authentication
- Managing database data with MongoDB
- Creating interactive dashboards with charts
- Handling CRUD operations for real-world applications

---

# Internship Task

This project was built as part of:

**Future Interns – Full Stack Web Development Internship**

**Task 2: Client Lead Management System (Mini CRM)**

---

# Author

**Shravani S**

GitHub:  
https://github.com/shravani1804

---

# License

This project is created for **learning and internship purposes**.
