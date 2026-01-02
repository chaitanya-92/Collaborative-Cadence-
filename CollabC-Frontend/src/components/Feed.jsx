import React, { useState, useEffect } from "react";
import { Heart, MessageCircle, Share2, PlusCircle, Send } from "lucide-react";
import { useSelector } from "react-redux";
import api from "../api/api";
import { MyToast } from "../Atoms/MyToast";
import { hasPermission } from "../utils/rbac";
import "./homepage.css";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPostContent, setNewPostContent] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    fetchFeed();
  }, []);

  const fetchFeed = async () => {
    try {
      setLoading(true);
      const response = await api.get("/feed");
      setPosts(response.data || []);
    } catch (error) {
      console.error("Error fetching feed:", error);
      MyToast.error("Failed to load feed");
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      // Optimistic update
      setPosts(
        posts.map((post) =>
          post.id === postId ? { ...post, likes: post.likes + 1, liked: true } : post
        )
      );
      // TODO: Call API to like post
      // await api.post(`/feed/${postId}/like`);
    } catch (error) {
      // Revert on error
      setPosts(
        posts.map((post) =>
          post.id === postId ? { ...post, likes: post.likes - 1, liked: false } : post
        )
      );
      MyToast.error("Failed to like post");
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPostContent.trim()) {
      MyToast.error("Please enter some content");
      return;
    }

    if (!hasPermission(user, "CREATE_POST")) {
      MyToast.error("You don't have permission to create posts");
      return;
    }

    setIsPosting(true);
    try {
      const response = await api.post("/feed", {
        content: newPostContent,
        type: "post",
      });
      
      setPosts([response.data.data, ...posts]);
      setNewPostContent("");
      MyToast.success("Post created successfully!");
    } catch (error) {
      console.error("Error creating post:", error);
      MyToast.error("Failed to create post");
    } finally {
      setIsPosting(false);
    }
  };

  const formatTime = (dateString) => {
    if (!dateString) return "Just now";
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (loading) {
    return (
      <div className="feed-wrapper" style={{ padding: "40px", textAlign: "center" }}>
        <p style={{ color: "var(--textcolor)" }}>Loading feed...</p>
      </div>
    );
  }

  return (
    <div className="feed-wrapper" style={{ padding: "20px", backgroundColor: "var(--ccnav)", minHeight: "100vh" }}>
      {/* ===== Create Post Section ===== */}
      {hasPermission(user, "CREATE_POST") && (
        <form onSubmit={handleCreatePost} className="create-post" style={{ marginBottom: "30px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: "bold",
              }}
            >
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <input
              type="text"
              placeholder="Share your latest beat, thought or collab..."
              className="create-post-input"
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: "12px",
                border: "1px solid var(--color3)",
                backgroundColor: "var(--color3)",
                color: "var(--textcolor)",
                outline: "none",
              }}
            />
            <button
              type="submit"
              disabled={isPosting}
              className="create-btn"
            >
              {isPosting ? "Posting..." : "Post"}
            </button>
          </div>
        </form>
      )}

      {/* ===== Feed Posts ===== */}
      <div className="feed-grid" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px", color: "var(--textcolor)", opacity: 0.7 }}>
            <p>No posts yet. Be the first to share something!</p>
          </div>
        ) : (
          posts.map((post) => (
            <div
              key={post.id}
              className="feed-card"
              style={{
                backgroundColor: "var(--color3)",
                borderRadius: "16px",
                padding: "20px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              {/* Header */}
              <div className="feed-header" style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <img
                  src={post.userAvatar || `https://ui-avatars.com/api/?name=${post.userName}&background=667eea&color=fff`}
                  alt={post.userName}
                  style={{ width: "48px", height: "48px", borderRadius: "50%", objectFit: "cover" }}
                />
                <div className="feed-header-info">
                  <h4 style={{ margin: 0, color: "var(--textcolor)", fontWeight: "600" }}>{post.userName}</h4>
                  <p style={{ margin: 0, color: "var(--textcolor)", opacity: 0.6, fontSize: "14px" }}>
                    {formatTime(post.createdAt)}
                  </p>
                </div>
              </div>

              {/* Content */}
              <p className="feed-text" style={{ color: "var(--textcolor)", marginBottom: "16px", lineHeight: "1.6" }}>
                {post.content}
              </p>

              {/* Footer */}
              <div className="feed-actions" style={{ display: "flex", gap: "16px", paddingTop: "16px", borderTop: "1px solid var(--color2)" }}>
                <button
                  onClick={() => handleLike(post.id)}
                  className="action-btn"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 16px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: "transparent",
                    color: post.liked ? "#ef4444" : "var(--textcolor)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  <Heart size={18} fill={post.liked ? "#ef4444" : "none"} /> {post.likes || 0}
                </button>
                <button
                  className="action-btn"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 16px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: "transparent",
                    color: "var(--textcolor)",
                    cursor: "pointer",
                  }}
                >
                  <MessageCircle size={18} /> {post.comments || 0}
                </button>
                <button
                  className="action-btn"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 16px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: "transparent",
                    color: "var(--textcolor)",
                    cursor: "pointer",
                  }}
                >
                  <Share2 size={18} /> Share
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Feed;
