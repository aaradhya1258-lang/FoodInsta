import React, {
  useEffect,
  useState,
} from "react";

import { useParams } from "react-router-dom";

import axios from "axios";

import "../../styles/profile.css";


const Profile = () => {

  const { id } = useParams();

  const [partner, setPartner] =
    useState(null);

  const [foodItems, setFoodItems] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [orderingFood, setOrderingFood] =
    useState(null);

  const [cancellingOrder, setCancellingOrder] =
    useState(null);

  const [orderMessage, setOrderMessage] =
    useState("");

  // Stores the order ID for each food item
  const [placedOrders, setPlacedOrders] =
    useState({});


  // =============================================
  // FETCH PROFILE DATA
  // =============================================

  useEffect(() => {

    const fetchData = async () => {

      try {

        // -----------------------------------------
        // FETCH FOOD PARTNER
        // -----------------------------------------

        const partnerResponse =
          await axios.get(
            `https://foodinsta-backend.onrender.com/api/food-partner/${id}`,
            {
              withCredentials: true,
            }
          );


        setPartner(
          partnerResponse.data.foodPartner ||
          partnerResponse.data
        );


        // -----------------------------------------
        // FETCH FOOD ITEMS
        // -----------------------------------------

        const foodResponse =
          await axios.get(
            `https://foodinsta-backend.onrender.com/api/food?partnerId=${id}`,
            {
              withCredentials: true,
            }
          );


        const foods =
          foodResponse.data.foodItems || [];


        setFoodItems(foods);


      } catch (error) {

        console.error(
          "Error fetching profile:",
          error.response?.data ||
          error.message
        );

      } finally {

        setLoading(false);

      }

    };


    fetchData();

  }, [id]);


  // =============================================
  // CREATE ORDER
  // =============================================

 const handleOrder = async (food) => {
    try {
        setOrderingFood(food._id);
        setOrderMessage("");

        const response = await axios.post(
            "https://foodinsta-backend.onrender.com/api/orders",
            {
                foodPartner: id,
                foodItems: [
                    {
                        food: food._id,
                        quantity: 1
                    }
                ],
                paymentMethod: "cod"
            },
            {
                withCredentials: true
            }
        );

        console.log(
            "Order created:",
            response.data
        );

        const createdOrder =
            response.data.order;

        if (createdOrder?._id) {
            setPlacedOrders(
                (previousOrders) => ({
                    ...previousOrders,
                    [food._id]: createdOrder._id
                })
            );
        }

        setOrderMessage(
            `Order placed successfully for ${food.name}!`
        );

    } catch (error) {
        console.error(
            "Order Error:",
            error.response?.data ||
            error.message
        );

        setOrderMessage(
            error.response?.data?.message ||
            "Unable to place order."
        );

    } finally {
        setOrderingFood(null);
    }
};


  // =============================================
  // CANCEL ORDER
  // =============================================

  const handleCancelOrder = async (foodId) => {

    const orderId =
      placedOrders[foodId];


    if (!orderId) {

      return;

    }


    try {

      setCancellingOrder(orderId);

      setOrderMessage("");


      const response =
        await axios.patch(

          `https://foodinsta-backend.onrender.com/api/orders/${orderId}/cancel`,

          {},

          {
            withCredentials: true,
          }

        );


      console.log(
        "Order cancelled:",
        response.data
      );


      // -----------------------------------------
      // REMOVE ORDER FROM ACTIVE ORDER LIST
      // -----------------------------------------

      setPlacedOrders(
        (previousOrders) => {

          const updatedOrders = {
            ...previousOrders,
          };

          delete updatedOrders[foodId];

          return updatedOrders;

        }
      );


      setOrderMessage(
        "Order cancelled successfully."
      );


    } catch (error) {

      console.error(
        "Cancel Order Error:",
        error.response?.data ||
        error.message
      );


      setOrderMessage(
        error.response?.data?.message ||
        "Unable to cancel order."
      );


    } finally {

      setCancellingOrder(null);

    }

  };


  // =============================================
  // LOADING
  // =============================================

  if (loading) {

    return (
      <div className="profile-page">

        <p className="profile-empty">
          Loading store profile...
        </p>

      </div>
    );

  }


  // =============================================
  // PARTNER NOT FOUND
  // =============================================

  if (!partner) {

    return (
      <div className="profile-page">

        <p className="profile-empty">
          Store profile not found.
        </p>

      </div>
    );

  }


  // =============================================
  // PAGE
  // =============================================

  return (

    <div className="profile-page">


      {/* =========================================
          PROFILE HEADER
      ========================================= */}

      <div className="profile-header">


        <div className="profile-meta">


          {/* AVATAR */}

          <div className="profile-avatar">

            <img
              src={partner.profileImage}
              alt={
                partner.name ||
                "Food Partner"
              }
              className="profile-avatar-img"
            />

          </div>


          {/* INFORMATION */}

          <div className="profile-info">

            <h1 className="profile-business">

              {partner.name ||
                "Food Partner"}

            </h1>


            <p className="profile-address">

              {partner.address ||
                "Address not available"}

            </p>

          </div>

        </div>


        {/* =======================================
            STATS
        ======================================= */}

        <div className="profile-stats">


          <div className="profile-stat">

            <span className="profile-stat-label">

              Total meals

            </span>


            <span className="profile-stat-value">

              {partner.totalMeals ?? 0}

            </span>

          </div>


          <div className="profile-stat">

            <span className="profile-stat-label">

              Customers served

            </span>


            <span className="profile-stat-value">

              {partner.customersServed ?? 0}

            </span>

          </div>


        </div>


      </div>


      {/* =========================================
          ORDER MESSAGE
      ========================================= */}

      {orderMessage && (

        <p className="order-message">

          {orderMessage}

        </p>

      )}


      {/* =========================================
          FOOD
      ========================================= */}

      {foodItems.length > 0 ? (

        <div className="profile-grid">

          {foodItems.map((food) => {

            const orderId =
              placedOrders[food._id];

            const isOrdering =
              orderingFood === food._id;

            const isCancelling =
              cancellingOrder === orderId;


            return (

              <div
                key={food._id}
                className="profile-grid-item"
              >


                {/* VIDEO */}

                {food.video && (

                  <video
                    className="profile-grid-video"
                    src={food.video}
                    controls
                    playsInline
                    preload="metadata"
                  />

                )}


                {/* =================================
                    FOOD INFORMATION
                ================================= */}

                <div className="profile-food-info">

                  <h3>
                    {food.name || "Food Item"}
                  </h3>

                  <p>
                    {food.description ||
                      "No description available."}
                  </p>


                  {/* =================================
                      FOOD PRICE
                  ================================= */}

                  <p className="food-price">
                    ₹{Number(food.price || 0).toFixed(2)}
                  </p>


                  {/* =================================
                      ORDER ACTIONS
                  ================================= */}

                  <div className="food-order-actions">


                    {/* ORDER NOW */}

                    {!orderId && (

                      <button
                        className="order-now-btn"
                        onClick={() =>
                          handleOrder(food)
                        }
                        disabled={isOrdering}
                      >

                        {isOrdering
                          ? "Placing Order..."
                          : "Order Now"}

                      </button>

                    )}


                    {/* CANCEL ORDER */}

                    {orderId && (

                      <button
                        className="cancel-order-btn"
                        onClick={() =>
                          handleCancelOrder(
                            food._id
                          )
                        }
                        disabled={isCancelling}
                      >

                        {isCancelling
                          ? "Cancelling..."
                          : "Cancel Order"}

                      </button>

                    )}

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      ) : (

        <p className="profile-empty">

          No food item available.

        </p>

      )}

    </div>

  );

};


export default Profile;