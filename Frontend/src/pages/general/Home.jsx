import React, { useEffect, useState } from "react";
import axios from "axios";
import ReelFeed from "../../components/ReelFeed";

const Home = () => {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchHomeFeed = async () => {
      try {
        const [foodRes, saveRes] = await Promise.allSettled([
          axios.get(
            "https://foodinsta-backend.onrender.com/api/food",
            {
              withCredentials: true,
            }
          ),

          axios.get(
            "https://foodinsta-backend.onrender.com/api/save",
            {
              withCredentials: true,
            }
          ),
        ]);

        const rawFoods =
          foodRes.status === "fulfilled"
            ? foodRes.value.data.foodItems || []
            : [];

        const rawSaves =
          saveRes.status === "fulfilled"
            ? saveRes.value.data.savedFoods || []
            : [];

        const savedFoodIds = new Set(
          rawSaves.map((s) =>
            s.food?._id
              ? s.food._id.toString()
              : s.food?.toString()
          )
        );

        const processedFoods = rawFoods.map((item) => ({
          ...item,
          isSaved: savedFoodIds.has(
            item._id.toString()
          ),
        }));

        if (isMounted) {
          setFoodItems(processedFoods);
        }
      } catch (error) {
        console.error(
          "Error fetching home feed:",
          error.response?.data || error.message
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchHomeFeed();

    return () => {
      isMounted = false;
    };
  }, []);

  // =============================================
  // LIKE
  // =============================================

  const handleLike = async (item) => {
    try {
      const response = await axios.post(
        `https://foodinsta-backend.onrender.com/api/food/${item._id}/like`,
        {},
        {
          withCredentials: true,
        }
      );

      return response.data;
    } catch (error) {
      console.error(
        "Error liking food video:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  // =============================================
  // SAVE
  // =============================================

  const handleSave = async (item) => {
    try {
      await axios.post(
        "https://foodinsta-backend.onrender.com/api/save",
        {
          foodId: item._id,
        },
        {
          withCredentials: true,
        }
      );
    } catch (error) {
      console.error(
        "Error saving video:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  // =============================================
  // UNSAVE
  // =============================================

  const handleUnsave = async (item) => {
    try {
      await axios.delete(
        `https://foodinsta-backend.onrender.com/api/save/${item._id}`,
        {
          withCredentials: true,
        }
      );
    } catch (error) {
      console.error(
        "Error removing saved video:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  // =============================================
  // ADD TO CART
  // =============================================

  const handleAddToCart = async (item) => {
  try {
    const foodPartnerId =
      item.foodPartner?._id ||
      item.foodPartner;

    if (!foodPartnerId) {
      throw new Error("Food partner information is missing");
    }

    const response = await axios.post(
      "https://foodinsta-backend.onrender.com/api/cart/add",
      {
        foodPartner: foodPartnerId,
        food: item._id,
        quantity: 1,
      },
      {
        withCredentials: true,
      }
    );

    console.log("Cart response:", response.data);

    return response.data;
  } catch (error) {
    console.error(
      "Add to cart error:",
      error.response?.data || error.message
    );

    throw error;
  }
};
  // =============================================
  // COMMENTS
  // =============================================

  const handleGetComments = async (foodId) => {
    try {
      const response = await axios.get(
        `https://foodinsta-backend.onrender.com/api/food/${foodId}/comments`,
        {
          withCredentials: true,
        }
      );

      return response.data.comments || [];
    } catch (error) {
      console.error(
        "Error fetching comments:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  const handleAddComment = async (
    foodId,
    text
  ) => {
    try {
      const response = await axios.post(
        `https://foodinsta-backend.onrender.com/api/food/${foodId}/comments`,
        {
          text,
        },
        {
          withCredentials: true,
        }
      );

      return response.data.comment;
    } catch (error) {
      console.error(
        "Error posting comment:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  const handleDeleteComment = async (
    foodId,
    commentId
  ) => {
    try {
      await axios.delete(
        `https://foodinsta-backend.onrender.com/api/food/${foodId}/comments/${commentId}`,
        {
          withCredentials: true,
        }
      );
    } catch (error) {
      console.error(
        "Error deleting comment:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  // =============================================
  // LOADING
  // =============================================

  if (loading) {
    return (
      <div
        className="home-loading"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Loading videos...
      </div>
    );
  }

  // =============================================
  // RENDER
  // =============================================

  return (
    <ReelFeed
      items={foodItems}
      onLike={handleLike}
      onSave={handleSave}
      onUnsave={handleUnsave}
      onAddToCart={handleAddToCart}
      onGetComments={handleGetComments}
      onAddComment={handleAddComment}
      onDeleteComment={handleDeleteComment}
      emptyMessage="No food videos available."
    />
  );
};

export default Home;