
import React, { useEffect, useState } from "react";
import api from "../../api";
import ReelFeed from "../../components/ReelFeed";

const Save = () => {
  const [savedVideos, setSavedVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchSavedVideos = async () => {
      try {
        const response = await api.get("/save");

        const saves = response.data.savedFoods || [];

        const foods = saves
          .filter(
            (save) =>
              save.food &&
              save.food._id &&
              save.food.video
          )
          .map((save) => ({
            ...save.food,
            isSaved: true,
            saveId: save._id,
          }));

        if (isMounted) {
          setSavedVideos(foods);
          setErrorMessage("");
        }
      } catch (error) {
        console.error(
          "Error fetching saved videos:",
          error.response?.data || error.message
        );

        if (isMounted) {
          if (error.response?.status === 401) {
            setErrorMessage(
              "Please login to view your saved videos."
            );
          } else {
            setErrorMessage(
              "Failed to load saved videos. Check your server connection."
            );
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSavedVideos();

    return () => {
      isMounted = false;
    };
  }, []);

  // LIKE FOOD
  const handleLike = async (item) => {
    try {
      await api.post(`/food/${item._id}/like`, {});
    } catch (error) {
      console.error(
        "Like error:",
        error.response?.data || error.message
      );
    }
  };

  // SAVE FOOD
  const handleSave = async (item) => {
    try {
      await api.post("/save", {
        foodId: item._id,
      });
    } catch (error) {
      console.error(
        "Save error:",
        error.response?.data || error.message
      );
    }
  };

  // UNSAVE FOOD
  const handleUnsave = async (item) => {
    try {
      await api.delete(`/save/${item._id}`);

      setSavedVideos((prev) =>
        prev.filter((video) => video._id !== item._id)
      );
    } catch (error) {
      console.error(
        "Unsave error:",
        error.response?.data || error.message
      );
    }
  };

  // GET COMMENTS
  const handleGetComments = async (foodId) => {
    try {
      const response = await api.get(
        `/food/${foodId}/comments`
      );

      return response.data.comments || [];
    } catch (error) {
      console.error(
        "Get comments error:",
        error.response?.data || error.message
      );

      return [];
    }
  };

  // ADD COMMENT
  const handleAddComment = async (foodId, text) => {
    try {
      const response = await api.post(
        `/food/${foodId}/comments`,
        { text }
      );

      return response.data.comment;
    } catch (error) {
      console.error(
        "Add comment error:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
        }}
      >
        Loading saved videos...
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ef4444",
        }}
      >
        <p>{errorMessage}</p>
      </div>
    );
  }

  return (
    <ReelFeed
      items={savedVideos}
      onLike={handleLike}
      onSave={handleSave}
      onUnsave={handleUnsave}
      onGetComments={handleGetComments}
      onAddComment={handleAddComment}
      emptyMessage="You haven't saved any videos yet."
    />
  );
};

export default Save;
