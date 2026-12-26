import React from "react";

import {
  BrowserRouter as Router,
  Route,
  Routes,
} from "react-router-dom";


import UserRegister
  from "../pages/auth/UserRegister";

import ChooseRegister
  from "../pages/auth/ChooseRegister";

import UserLogin
  from "../pages/auth/UserLogin";

import FoodPartnerRegister
  from "../pages/auth/FoodPartnerRegister";

import FoodPartnerLogin
  from "../pages/auth/FoodPartnerLogin";


import Home
  from "../pages/general/Home";

import Save
  from "../pages/general/Save";


import BottomNav
  from "../components/BottomNav";


import CreateFood
  from "../pages/food-partner/CreateFood";

import Profile
  from "../pages/food-partner/Profile";

import Orders
  from "../pages/food-partner/Orders";
import Cart from "../pages/user/Cart";
import MyOrders from "../pages/user/MyOrders";
import Explore from "../pages/explore/Explore";
import AdminDashboard from "../pages/admin/AdminDashboard";
import Reviews from "../pages/general/Reviews";
import Payments from "../pages/general/Payments";
import Notifications from "../pages/user/Notifications";


const AppRoutes = () => {

  return (

    <Router>

      <Routes>


        {/* =========================================
            AUTH
        ========================================= */}

        <Route
          path="/register"
          element={<ChooseRegister />}
        />


        <Route
          path="/user/register"
          element={<UserRegister />}
        />


        <Route
          path="/user/login"
          element={<UserLogin />}
        />


        <Route
          path="/food-partner/register"
          element={<FoodPartnerRegister />}
        />


        <Route
          path="/food-partner/login"
          element={<FoodPartnerLogin />}
        />


        {/* =========================================
            HOME
        ========================================= */}

        <Route
          path="/"
          element={
            <>
              <Home />
              <BottomNav />
            </>
          }
        />


        {/* =========================================
            SAVE PAGE
        ========================================= */}

        <Route
          path="/save"
          element={
            <>
              <Save />
              <BottomNav />
            </>
          }
        />


        <Route path="/explore" element={<Explore />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/orders" element={<MyOrders />} />

        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/reviews" element={<Reviews />} />

        <Route path="/payments" element={<Payments />} />

        <Route path="/notifications" element={<Notifications />} />

        {/* =========================================
            CREATE FOOD
        ========================================= */}

        <Route
          path="/create-food"
          element={<CreateFood />}
        />


        {/* =========================================
            FOOD PARTNER PROFILE
        ========================================= */}

        <Route
          path="/food-partner/:id"
          element={<Profile />}
        />


        {/* =========================================
            FOOD PARTNER ORDERS
        ========================================= */}

        <Route
          path="/food-partner/orders"
          element={<Orders />}
        />


      </Routes>

    </Router>

  );

};


export default AppRoutes;