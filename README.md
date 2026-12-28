# 🍔 Foodie – Food Reels & Food Ordering Platform

Foodie is a MERN Stack web application that combines short-form food videos with an online food ordering experience. Users can explore food reels, discover food partners, save their favourite food items, and place orders through an interactive interface.

## 🚀 Features

### 👤 User Features
- User registration and login.
- Explore food reels and discover food.
- Save favourite food items.
- Add food items to cart.
- Place and track orders.
- Manage user profile.
- View reviews and notifications.

### 🍽️ Food Partner Features
- Food partner registration and login.
- Create and upload food content.
- Manage food partner profiles.
- View and manage customer orders.

### 🔐 Admin Features
- Admin dashboard.
- Manage platform activities.

## 🛠️ Technologies Used

**Frontend**
- React.js
- Vite
- React Router DOM
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB

**Other Tools**
- Git & GitHub
- Cloudinary

## 📂 Project Structure

```text
Foodie/
│
├── Backend/
│
├── Frontend/
│   ├── public/
│   │   ├── photos/
│   │   └── ...
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   ├── explore/
│   │   │   ├── food-partner/
│   │   │   ├── general/
│   │   │   └── user/
│   │   ├── routes/
│   │   └── styles/
│   │
│   └── package.json
│
├── videos/
│   ├── video1.mp4
│   ├── video2.mp4
│   ├── video3.mp4
│   └── video4.mp4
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

### 2. Setup Frontend

```bash
cd Frontend
npm install
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

### 3. Setup Backend

Open another terminal:

```bash
cd Backend
npm install
npm start
```

Configure the required environment variables in the backend `.env` file before starting the server.

## 🎬 Example Videos

The repository includes four example food videos to demonstrate the food reels functionality.

## 🔮 Future Improvements

- Online payment gateway integration.
- Real-time order tracking.
- Enhanced food recommendations.
- Improved search and filtering.
- Additional user and food partner features.

## 👩‍💻 Developer

Developed as a MERN Stack Web Development Project.

---

⭐ If you find this project interesting, consider giving it a star!
