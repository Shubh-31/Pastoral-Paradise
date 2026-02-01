# Farm House Booking Platform

This project is a farm house booking web application developed to enable users to discover, reserve, and manage farm house bookings with a smooth and intuitive experience.  
The platform supports role-based access for guests, users, and farm house owners, with end-to-end booking and email notification workflows.

---

## 🚀 Tech Stack

- **Framework:** Next.js
- **Language:** JavaScript
- **Styling:** Tailwind CSS
- **Architecture:** Component-Based Architecture

---

## 🧩 Architecture

- Component-based architecture for reusability and scalability
- Separation of concerns between UI components, business logic, and data handling
- Modular structure for easy maintenance and feature expansion

---

## 🔐 Authentication & Roles

The platform supports **role-based access**:

- **Guest User**
  - Browse farm houses
  - Select dates and make reservations without login
  - Receive booking confirmation details via email

- **Registered User**
  - Create and manage a user profile
  - View previous bookings
  - Repeat bookings easily
  - Receive booking updates via email

- **Farm House Owner**
  - Receive reservation requests
  - Confirm or deny bookings
  - Manage reservations related to their farm house

---

## 🔄 Booking Flow

1. User selects a farm house of choice
2. User selects preferred booking dates
3. Reservation is created for the selected dates
4. User enters personal details (login not mandatory)
5. Booking details are sent to the user via email
6. Farm house owner receives reservation details
7. Owner can **confirm or deny** the reservation
8. Any update in reservation status is communicated to the user via email

---

## 📧 Email Notifications

- Booking details sent to users after reservation
- Reservation status updates (confirmed / denied) sent via email
- Owner receives reservation requests instantly

---

## ✨ Features

- Role-based login and access control
- Guest booking without mandatory authentication
- User profile with booking history
- Farm house owner reservation management
- Responsive UI built with Tailwind CSS
- Clean and maintainable codebase

---

## 🛠 Deployment

- Production-ready configuration
- Can be deployed on modern hosting platforms
- Environment variables and sensitive configurations managed securely

---

## 📁 Project Setup (Local Development)

```bash
npm install
npm run dev
