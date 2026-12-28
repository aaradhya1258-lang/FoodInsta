# 🍔 Foodie – Food Reels & Online Food Ordering Platform

Foodie is a MERN Stack web application that combines short-form food videos with an online food ordering experience. It allows users to explore food reels, discover food partners, save their favourite food items, add products to their cart, and place orders through an interactive interface.

## 🚀 Features

### 👤 User Features
- User registration and login.
- Explore food reels.
- Browse food items and food partners.
- Save favourite food items.
- Add food items to cart.
- Place orders and view order history.
- Manage user profile.
- View notifications and reviews.

### 🍽️ Food Partner Features
- Food partner registration and login.
- Create and upload food reels.
- Manage food partner profiles.
- View and manage customer orders.

### 🔐 Admin Features
- Admin authentication.
- Admin dashboard.
- Manage platform activities.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- React Router DOM
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

**Cloud & Tools**
- Cloudinary – Media storage
- Git & GitHub – Version control
- Postman – API testing

## 📂 Project Structure

```text
Foodie/
│
├── Backend/
│   ├── postman/
│   ├── src/
│   │   ├── config/
│   │   │   ├── cloudinary.js
│   │   │   └── seedAdmin.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── admin.controller.js
│   │   │   ├── auth.controller.js
│   │   │   ├── cart.controller.js
│   │   │   ├── comment.controller.js
│   │   │   ├── food-partner.controller.js
│   │   │   ├── food.controller.js
│   │   │   ├── like.controller.js
│   │   │   ├── notification.controller.js
│   │   │   ├── order.controller.js
│   │   │   ├── payment.controller.js
│   │   │   ├── review.controller.js
│   │   │   └── save.controller.js
│   │   │
│   │   ├── db/
│   │   │   └── db.js
│   │   │
│   │   ├── middlewares/
│   │   │   ├── admin.middleware.js
│   │   │   ├── auth.middleware.js
│   │   │   ├── food-partner.middleware.js
│   │   │   └── upload.middleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── cart.model.js
│   │   │   ├── food.model.js
│   │   │   ├── foodpartner.model.js
│   │   │   ├── likes.model.js
│   │   │   ├── notification.model.js
│   │   │   ├── order.model.js
│   │   │   ├── payment.model.js
│   │   │   ├── review.model.js
│   │   │   ├── save.model.js
│   │   │   └── user.model.js
│   │   │
│   │   ├── routes/
│   │   │   ├── admin.routes.js
│   │   │   ├── auth.routes.js
│   │   │   ├── cart.routes.js
│   │   │   ├── food-partner.routes.js
│   │   │   ├── food.routes.js
│   │   │   ├── notification.routes.js
│   │   │   ├── order.routes.js
│   │   │   ├── payment.routes.js
│   │   │   ├── review.routes.js
│   │   │   └── save.routes.js
│   │   │
│   │   ├── services/
│   │   │   ├── notification.service.js
│   │   │   └── storage.service.js
│   │   │
│   │   └── apps.js
│   │
│   ├── uploads/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── BottomNav.jsx
│   │   │   └── ReelFeed.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   ├── explore/
│   │   │   ├── food-partner/
│   │   │   ├── general/
│   │   │   └── user/
│   │   │
│   │   ├── routes/
│   │   │   └── AppRoutes.jsx
│   │   │
│   │   ├── styles/
│   │   ├── api.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── videos/
│   │   ├── Example Video 1
│   │   ├── Example Video 2
│   │   ├── Example Video 3
│   │   └── Example Video 4
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Foodie
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file using the provided `.env.example` and configure the required environment variables.

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## 🔑 Environment Variables

The backend requires environment variables for:

- MongoDB database connection.
- JWT authentication.
- Cloudinary configuration.
- Payment gateway configuration.
- Frontend URL and other application settings.

Refer to `Backend/.env.example` for the required configuration.

**Note:** Never upload your actual `.env` file or expose secret API keys on GitHub.

## 🎬 Example Videos

The project includes four example food videos inside the `Frontend/videos/` directory. These videos can be used for demonstrating and testing the food reels functionality.

## 📌 Version Control

The project uses Git and GitHub for version control.

The `.gitignore` file excludes:
- Node modules.
- Environment variables.
- Backend uploaded files.
- Build and distribution files.
- Logs and debug files.
- IDE and operating system files.
- Local Postman configuration.

## 🔮 Future Improvements

- Online payment gateway enhancements.
- Real-time order tracking.
- Advanced food recommendations.
- Improved search and filtering.
- Enhanced user experience.
- Additional food partner and admin features.

## 👩‍💻 Developer

**Developed as a MERN Stack Web Development Project.**

---

⭐ If you find this project interesting, don't forget to give it a star!
