import React, { useEffect, useState } from "react";
import axios from "axios";
import ReelFeed from "../../components/ReelFeed";

const Save = () => {
  const [savedVideos, setSavedVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchSavedVideos = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/save", {
          withCredentials: true,
        });

        const saves = response.data.savedFoods || [];

        const foods = saves
          .filter((save) => save.food && save.food._id && save.food.video)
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
        console.error("Error fetching saved videos:", error);
        if (isMounted) {
          if (error.response?.status === 401) {
            setErrorMessage("Please login to view your saved videos.");
          } else {
            setErrorMessage("Failed to load saved videos. Check your server connection.");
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

  // =============================================
  // ACTION HANDLERS
  // =============================================
  const handleLike = async (item) => {
    await axios.post(
      `http://localhost:3000/api/food/${item._id}/like`,
      {},
      { withCredentials: true }
    );
  };

  const handleSave = async (item) => {
    await axios.post(
      "http://localhost:3000/api/save",
      { foodId: item._id },
      { withCredentials: true }
    );
  };

  const handleUnsave = async (item) => {
    await axios.delete(`http://localhost:3000/api/save/${item._id}`, {
      withCredentials: true,
    });
    setSavedVideos((prev) => prev.filter((v) => v._id !== item._id));
  };

  const handleGetComments = async (foodId) => {
    const response = await axios.get(
      `http://localhost:3000/api/food/${foodId}/comments`,
      { withCredentials: true }
    );
    return response.data.comments || [];
  };

  const handleAddComment = async (foodId, text) => {
    const response = await axios.post(
      `http://localhost:3000/api/food/${foodId}/comments`,
      { text },
      { withCredentials: true }
    );
    return response.data.comment;
  };

  // =============================================
  // RENDER
  // =============================================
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