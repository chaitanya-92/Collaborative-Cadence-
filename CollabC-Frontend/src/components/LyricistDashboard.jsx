import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Edit2, Trash2, Plus, X } from "lucide-react";
import api from "../api/api";
import { MyToast } from "../Atoms/MyToast";
import { isOwner } from "../utils/rbac";

const LyricistDashboard = () => {
  const [lyrics, setLyrics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    genre: "",
    mood: "",
    language: "English",
  });
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    fetchLyrics();
  }, []);

  const fetchLyrics = async () => {
    try {
      setLoading(true);
      const response = await api.get("/lyrics");
      // Filter to show only user's lyrics
      const userLyrics = (response.data || []).filter(
        (lyric) => isOwner(user, lyric.artistId)
      );
      setLyrics(userLyrics);
    } catch (error) {
      console.error("Error fetching lyrics:", error);
      MyToast.error("Failed to load lyrics");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update existing
        await api.put(`/lyrics/${editingId}`, formData);
        MyToast.success("Lyrics updated successfully!");
      } else {
        // Create new
        await api.post("/lyrics", formData);
        MyToast.success("Lyrics created successfully!");
      }
      resetForm();
      fetchLyrics();
    } catch (error) {
      console.error("Error saving lyrics:", error);
      MyToast.error("Failed to save lyrics");
    }
  };

  const handleEdit = (lyric) => {
    setEditingId(lyric.id);
    setFormData({
      title: lyric.title || "",
      description: lyric.description || "",
      content: lyric.content || "",
      genre: lyric.genre || "",
      mood: lyric.mood || "",
      language: lyric.language || "English",
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lyric?")) return;

    try {
      await api.delete(`/lyrics/${id}`);
      MyToast.success("Lyrics deleted successfully!");
      fetchLyrics();
    } catch (error) {
      console.error("Error deleting lyrics:", error);
      MyToast.error("Failed to delete lyrics");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      content: "",
      genre: "",
      mood: "",
      language: "English",
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        padding: "40px",
        backgroundColor: "var(--color2)",
        color: "var(--textcolor)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <h1 className="section-title">
            Lyricist Dashboard
          </h1>
          <button
            onClick={() => setShowForm(!showForm)}
            style={{
              padding: "12px 24px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              cursor: "pointer",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {showForm ? <X size={20} /> : <Plus size={20} />}
            {showForm ? "Cancel" : "Add New Lyrics"}
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            style={{
              backgroundColor: "var(--color3)",
              padding: "30px",
              borderRadius: "16px",
              marginBottom: "30px",
            }}
          >
            <h2 style={{ marginBottom: "20px", fontSize: "1.5rem" }}>
              {editingId ? "Edit Lyrics" : "Create New Lyrics"}
            </h2>
            <div style={{ display: "grid", gap: "16px" }}>
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
                style={{
                  padding: "12px 16px",
                  borderRadius: "8px",
                  border: "1px solid var(--color2)",
                  backgroundColor: "var(--color2)",
                  color: "var(--textcolor)",
                  outline: "none",
                }}
              />
              <input
                type="text"
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                style={{
                  padding: "12px 16px",
                  borderRadius: "8px",
                  border: "1px solid var(--color2)",
                  backgroundColor: "var(--color2)",
                  color: "var(--textcolor)",
                  outline: "none",
                }}
              />
              <textarea
                placeholder="Lyrics Content"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                required
                rows={10}
                style={{
                  padding: "12px 16px",
                  borderRadius: "8px",
                  border: "1px solid var(--color2)",
                  backgroundColor: "var(--color2)",
                  color: "var(--textcolor)",
                  outline: "none",
                  resize: "vertical",
                }}
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
                <input
                  type="text"
                  placeholder="Genre"
                  value={formData.genre}
                  onChange={(e) =>
                    setFormData({ ...formData, genre: e.target.value })
                  }
                  style={{
                    padding: "12px 16px",
                    borderRadius: "8px",
                    border: "1px solid var(--color2)",
                    backgroundColor: "var(--color2)",
                    color: "var(--textcolor)",
                    outline: "none",
                  }}
                />
                <input
                  type="text"
                  placeholder="Mood"
                  value={formData.mood}
                  onChange={(e) =>
                    setFormData({ ...formData, mood: e.target.value })
                  }
                  style={{
                    padding: "12px 16px",
                    borderRadius: "8px",
                    border: "1px solid var(--color2)",
                    backgroundColor: "var(--color2)",
                    color: "var(--textcolor)",
                    outline: "none",
                  }}
                />
                <input
                  type="text"
                  placeholder="Language"
                  value={formData.language}
                  onChange={(e) =>
                    setFormData({ ...formData, language: e.target.value })
                  }
                  style={{
                    padding: "12px 16px",
                    borderRadius: "8px",
                    border: "1px solid var(--color2)",
                    backgroundColor: "var(--color2)",
                    color: "var(--textcolor)",
                    outline: "none",
                  }}
                />
              </div>
              <div style={{ display: "flex", gap: "12px" }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: "12px 24px",
                    borderRadius: "8px",
                    border: "none",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    cursor: "pointer",
                    fontWeight: "500",
                  }}
                >
                  {editingId ? "Update" : "Create"} Lyrics
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  style={{
                    padding: "12px 24px",
                    borderRadius: "8px",
                    border: "1px solid var(--color2)",
                    backgroundColor: "transparent",
                    color: "var(--textcolor)",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Lyrics List */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <p>Loading your lyrics...</p>
          </div>
        ) : lyrics.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px",
              backgroundColor: "var(--color3)",
              borderRadius: "16px",
              opacity: 0.7,
            }}
          >
            <p style={{ fontSize: "1.2rem", marginBottom: "16px" }}>
              No lyrics yet
            </p>
            <p>Click "Add New Lyrics" to get started!</p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "20px" }}>
            {lyrics.map((lyric) => (
              <div
                key={lyric.id}
                style={{
                  backgroundColor: "var(--color3)",
                  padding: "24px",
                  borderRadius: "16px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    marginBottom: "16px",
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: "1.5rem", fontWeight: "600", marginBottom: "8px" }}>
                      {lyric.title}
                    </h3>
                    <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                      {lyric.genre && (
                        <span
                          style={{
                            padding: "4px 12px",
                            borderRadius: "12px",
                            backgroundColor: "var(--color2)",
                            fontSize: "12px",
                          }}
                        >
                          {lyric.genre}
                        </span>
                      )}
                      {lyric.mood && (
                        <span
                          style={{
                            padding: "4px 12px",
                            borderRadius: "12px",
                            backgroundColor: "var(--color2)",
                            fontSize: "12px",
                          }}
                        >
                          {lyric.mood}
                        </span>
                      )}
                      {lyric.language && (
                        <span
                          style={{
                            padding: "4px 12px",
                            borderRadius: "12px",
                            backgroundColor: "var(--color2)",
                            fontSize: "12px",
                          }}
                        >
                          {lyric.language}
                        </span>
                      )}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      onClick={() => handleEdit(lyric)}
                      style={{
                        padding: "8px",
                        borderRadius: "8px",
                        border: "none",
                        backgroundColor: "var(--color2)",
                        color: "var(--textcolor)",
                        cursor: "pointer",
                      }}
                      title="Edit"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(lyric.id)}
                      style={{
                        padding: "8px",
                        borderRadius: "8px",
                        border: "none",
                        backgroundColor: "rgba(239, 68, 68, 0.2)",
                        color: "#ef4444",
                        cursor: "pointer",
                      }}
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                {lyric.description && (
                  <p style={{ opacity: 0.8, marginBottom: "12px" }}>
                    {lyric.description}
                  </p>
                )}
                <div
                  style={{
                    padding: "16px",
                    backgroundColor: "var(--color2)",
                    borderRadius: "8px",
                    maxHeight: "200px",
                    overflowY: "auto",
                  }}
                >
                  <p style={{ whiteSpace: "pre-wrap", lineHeight: "1.6" }}>
                    {lyric.content}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "16px",
                    paddingTop: "16px",
                    borderTop: "1px solid var(--color2)",
                    fontSize: "14px",
                    opacity: 0.7,
                  }}
                >
                  <span>Views: {lyric.views || 0}</span>
                  <span>Likes: {lyric.likes || 0}</span>
                  <span>
                    Created: {new Date(lyric.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LyricistDashboard;
