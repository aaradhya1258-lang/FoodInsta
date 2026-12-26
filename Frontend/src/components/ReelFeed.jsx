import React, {
  useEffect,
  useRef,
  useState
} from "react";

import { Link } from "react-router-dom";

import "../styles/reels.css";

// ======================================================
// REEL ITEM
// ======================================================

const ReelItem = ({
  item,
  setVideoRef,
  handleVideoPlay,
  onLike,
  onSave,
  onUnsave,
  onAddToCart,
  onOpenComments,
  commentCount
}) => {
  const [isLiked, setIsLiked] = useState(
    item.isLiked || false
  );

  const [likesCount, setLikesCount] = useState(
    item.likeCount ??
      item.likesCount ??
      (Array.isArray(item.likes)
        ? item.likes.length
        : item.likes) ??
      0
  );

  const [isSaved, setIsSaved] = useState(
    item.isSaved || false
  );

  const [savesCount, setSavesCount] = useState(
    item.savesCount ??
      item.bookmarks ??
      item.saves ??
      0
  );

  const [isAddingToCart, setIsAddingToCart] =
    useState(false);

  // ======================================================
  // LIKE
  // ======================================================

  const handleLikeClick = async () => {
    const nextState = !isLiked;

    setIsLiked(nextState);

    setLikesCount((prev) =>
      nextState
        ? prev + 1
        : Math.max(0, prev - 1)
    );

    try {
      if (onLike) {
        await onLike(item);
      }
    } catch {
      setIsLiked(!nextState);

      setLikesCount((prev) =>
        nextState
          ? Math.max(0, prev - 1)
          : prev + 1
      );
    }
  };

  // ======================================================
  // SAVE
  // ======================================================

  const handleSaveClick = async () => {
    const nextState = !isSaved;

    setIsSaved(nextState);

    setSavesCount((prev) =>
      nextState
        ? prev + 1
        : Math.max(0, prev - 1)
    );

    try {
      if (nextState) {
        if (onSave) {
          await onSave(item);
        }
      } else {
        if (onUnsave) {
          await onUnsave(item);
        }
      }
    } catch {
      setIsSaved(!nextState);

      setSavesCount((prev) =>
        nextState
          ? Math.max(0, prev - 1)
          : prev + 1
      );
    }
  };

  // ======================================================
  // ADD TO CART
  // ======================================================

  const handleAddToCartClick = async () => {
    if (!onAddToCart || isAddingToCart) {
      return;
    }

    try {
      setIsAddingToCart(true);

      await onAddToCart(item);

      alert("Food added to cart");
    } catch (error) {
      console.error(
        "Add to cart error:",
        error
      );

      alert(
        error.response?.data?.message ||
          error.message ||
          "Unable to add food to cart"
      );
    } finally {
      setIsAddingToCart(false);
    }
  };

  // ======================================================
  // UI
  // ======================================================

  return (
    <section className="reel">

      {/* VIDEO */}

      <video
        ref={setVideoRef(item._id)}
        className="reel-video"
        src={item.video}
        muted
        autoPlay
        loop
        playsInline
        preload="metadata"
        onPlay={(event) =>
          handleVideoPlay(
            event.currentTarget
          )
        }
      />

      <div className="reel-overlay">

        <div className="reel-overlay-gradient" />

        {/* ==================================================
            ACTION BUTTONS
        ================================================== */}

        <div className="reel-actions">

          {/* LIKE */}

          <div className="reel-action-group">

            <button
              type="button"
              className={`reel-action ${
                isLiked ? "active" : ""
              }`}
              onClick={handleLikeClick}
              aria-label="Like"
            >
              {isLiked ? "❤️" : "🤍"}
            </button>

            <span className="reel-action__count">
              {likesCount}
            </span>

          </div>

          {/* SAVE */}

          <div className="reel-action-group">

            <button
              type="button"
              className={`reel-action ${
                isSaved ? "active" : ""
              }`}
              onClick={handleSaveClick}
              aria-label="Save"
            >
              {isSaved ? "🔖" : "📑"}
            </button>

            <span className="reel-action__count">
              {savesCount}
            </span>

          </div>

          {/* COMMENT */}

          <div className="reel-action-group">

            <button
              type="button"
              className="reel-action"
              onClick={() =>
                onOpenComments(item)
              }
              aria-label="Comments"
            >
              💬
            </button>

            <span className="reel-action__count">
              {commentCount}
            </span>

          </div>

          {/* ADD TO CART */}

          <div className="reel-action-group">

            <button
              type="button"
              className="reel-action cart-action"
              onClick={handleAddToCartClick}
              disabled={isAddingToCart}
              aria-label="Add to cart"
            >
              {isAddingToCart
                ? "⏳"
                : "🛒"}
            </button>

            <span className="reel-action__count">
              {isAddingToCart
                ? "Adding"
                : "Cart"}
            </span>

          </div>

        </div>

        {/* ==================================================
            DESCRIPTION
        ================================================== */}

        <div className="reel-content">

          <p className="reel-description">
            {item.description}
          </p>

          {item.foodPartner?._id && (
            <Link
              className="reel-btn"
              to={`/food-partner/${item.foodPartner._id}`}
              state={{
                selectedFoodId: item._id
              }}
            >
              Visit store
            </Link>
          )}

        </div>

      </div>

    </section>
  );
};

// ======================================================
// REEL FEED
// ======================================================

const ReelFeed = ({
  items = [],
  onLike,
  onSave,
  onUnsave,
  onAddToCart,
  onGetComments,
  onAddComment,
  onDeleteComment,
  emptyMessage = "No videos yet."
}) => {

  const videoRefs = useRef(
    new Map()
  );

  const [
    activeCommentItem,
    setActiveCommentItem
  ] = useState(null);

  const [
    comments,
    setComments
  ] = useState([]);

  const [
    commentText,
    setCommentText
  ] = useState("");

  const [
    loadingComments,
    setLoadingComments
  ] = useState(false);

  // ======================================================
  // COMMENT COUNTS
  // ======================================================

  const [
    commentCounts,
    setCommentCounts
  ] = useState({});

  // ======================================================
  // INITIALIZE COMMENT COUNTS
  // ======================================================

  useEffect(() => {
    const counts = {};

    items.forEach((item) => {
      counts[item._id] =
        item.commentsCount ??
        (Array.isArray(item.comments)
          ? item.comments.length
          : 0);
    });

    setCommentCounts(counts);
  }, [items]);

  // ======================================================
  // VIDEO REF
  // ======================================================

  const setVideoRef = (id) => (element) => {
    if (element) {
      videoRefs.current.set(
        id,
        element
      );
    } else {
      videoRefs.current.delete(id);
    }
  };

  // ======================================================
  // VIDEO OBSERVER
  // ======================================================

  useEffect(() => {
    const videos =
      Array.from(
        videoRefs.current.values()
      );

    if (videos.length === 0) {
      return;
    }

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const video =
              entry.target;

            if (
              !(video instanceof
                HTMLVideoElement)
            ) {
              return;
            }

            if (
              entry.isIntersecting &&
              entry.intersectionRatio >= 0.6
            ) {
              video
                .play()
                .catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        {
          threshold: [
            0.25,
            0.6,
            1
          ]
        }
      );

    videos.forEach((video) => {
      observer.observe(video);
    });

    return () => {
      observer.disconnect();
    };
  }, [items]);

  // ======================================================
  // PAUSE OTHER VIDEOS
  // ======================================================

  const handleVideoPlay = (
    currentVideo
  ) => {
    videoRefs.current.forEach(
      (video) => {
        if (video !== currentVideo) {
          video.pause();
        }
      }
    );
  };

  // ======================================================
  // OPEN COMMENTS
  // ======================================================

  const handleOpenComments =
    async (item) => {

      setActiveCommentItem(item);

      setComments([]);

      setCommentText("");

      setLoadingComments(true);

      if (onGetComments) {
        try {
          const fetchedComments =
            await onGetComments(
              item._id
            );

          setComments(
            Array.isArray(
              fetchedComments
            )
              ? fetchedComments
              : []
          );
        } catch (err) {
          console.error(
            "Failed to load comments:",
            err
          );
        } finally {
          setLoadingComments(false);
        }
      } else {
        setLoadingComments(false);
      }
    };

  // ======================================================
  // POST COMMENT
  // ======================================================

  const handlePostComment =
    async (e) => {

      e.preventDefault();

      if (
        !commentText.trim() ||
        !activeCommentItem ||
        !onAddComment
      ) {
        return;
      }

      try {
        const addedComment =
          await onAddComment(
            activeCommentItem._id,
            commentText.trim()
          );

        if (addedComment) {
          setComments((prev) => [
            ...prev,
            addedComment
          ]);
        }

        setCommentCounts((prev) => ({
          ...prev,

          [activeCommentItem._id]:
            (prev[
              activeCommentItem._id
            ] || 0) + 1
        }));

        setCommentText("");
      } catch (err) {
        console.error(
          "Failed to post comment:",
          err
        );
      }
    };

  // ======================================================
  // DELETE COMMENT
  // ======================================================

  const handleDeleteComment =
    async (commentId) => {

      if (
        !activeCommentItem ||
        !onDeleteComment
      ) {
        return;
      }

      try {
        await onDeleteComment(
          activeCommentItem._id,
          commentId
        );

        setComments((prev) =>
          prev.filter(
            (comment) =>
              comment._id !== commentId
          )
        );

        setCommentCounts((prev) => ({
          ...prev,

          [activeCommentItem._id]:
            Math.max(
              0,
              (prev[
                activeCommentItem._id
              ] || 0) - 1
            )
        }));
      } catch (err) {
        console.error(
          "Failed to delete comment:",
          err
        );
      }
    };

  // ======================================================
  // EMPTY STATE
  // ======================================================

  if (items.length === 0) {
    return (
      <div className="reels-page">

        <div className="empty-state">

          <p>
            {emptyMessage}
          </p>

        </div>

      </div>
    );
  }

  // ======================================================
  // PAGE
  // ======================================================

  return (
    <div className="reels-page">

      <div className="reels-feed">

        {items.map((item) => (

          <ReelItem
            key={item._id}
            item={item}
            setVideoRef={setVideoRef}
            handleVideoPlay={
              handleVideoPlay
            }
            onLike={onLike}
            onSave={onSave}
            onUnsave={onUnsave}
            onAddToCart={
              onAddToCart
            }
            onOpenComments={
              handleOpenComments
            }
            commentCount={
              commentCounts[
                item._id
              ] || 0
            }
          />

        ))}

      </div>

      {/* ==================================================
          COMMENT DRAWER
      ================================================== */}

      {activeCommentItem && (

        <div
          className="comment-drawer-overlay"
          onClick={() =>
            setActiveCommentItem(null)
          }
        >

          <div
            className="comment-drawer"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* HEADER */}

            <div className="comment-drawer-header">

              <h3>
                Comments
              </h3>

              <button
                type="button"
                className="close-btn"
                onClick={() =>
                  setActiveCommentItem(
                    null
                  )
                }
              >
                ✕
              </button>

            </div>

            {/* COMMENT LIST */}

            <div className="comment-list">

              {loadingComments ? (

                <p className="loading-text">
                  Loading comments...
                </p>

              ) : comments.length === 0 ? (

                <p className="empty-text">
                  No comments yet.
                  Be the first!
                </p>

              ) : (

                comments.map(
                  (c, index) => (

                    <div
                      key={
                        c._id ||
                        index
                      }
                      className="comment-item"
                    >

                      <strong>
                        {c.user?.name ||
                          c.user
                            ?.username ||
                          "User"}
                      </strong>

                      <p>
                        {c.text}
                      </p>

                      {c._id &&
                        onDeleteComment && (
                          <button
                            type="button"
                            className="comment-delete-btn"
                            onClick={() =>
                              handleDeleteComment(
                                c._id
                              )
                            }
                          >
                            Delete
                          </button>
                        )}

                    </div>

                  )
                )

              )}

            </div>

            {/* ==================================================
                COMMENT FORM
            ================================================== */}

            <form
              className="comment-form"
              onSubmit={
                handlePostComment
              }
            >

              <input
                type="text"
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) =>
                  setCommentText(
                    e.target.value
                  )
                }
              />

              <button
                type="submit"
                disabled={
                  !commentText.trim()
                }
              >
                Post
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
};

export default ReelFeed;