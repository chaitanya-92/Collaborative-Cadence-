import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Edit2, Trash2, Plus, X, Play, Pause } from "lucide-react";
import api from "../api/api";
import { MyToast } from "../Atoms/MyToast";
import { isOwner } from "../utils/rbac";

const ProducerDashboard = () => {
  const [beats, setBeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [playingId, setPlayingId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    bpm: "",
    genre: "",
    price: "",
    tags: "",
    duration: "",
  });
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    fetchBeats();
  }, []);

  const fetchBeats = async () => {
    try {
      setLoading(true);
      const response = await api.get("/beats");
      // Filter to show only user's beats
      const userBeats = (response.data || []).filter(
        (beat) => isOwner(user, beat.producerId)
      );
      setBeats(userBeats);
    } catch (error) {
      console.error("Error fetching beats:", error);
      MyToast.error("Failed to load beats");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const tagsArray = formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag);

      const beatData = {
        ...formData,
        tags: tagsArray,
        bpm: parseInt(formData.bpm),
        price: parseFloat(formData.price),
        duration: parseInt(formData.duration),
      };

      if (editingId) {
        await api.put(`/beats/${editingId}`, beatData);
        MyToast.success("Beat updated successfully!");
      } else {
        await api.post("/beats", beatData);
        MyToast.success("Beat created successfully!");
      }
      resetForm();
      fetchBeats();
    } catch (error) {
      console.error("Error saving beat:", error);
      MyToast.error("Failed to save beat");
    }
  };

  const handleEdit = (beat) => {
    setEditingId(beat.id);
    setFormData({
      title: beat.title || "",
      bpm: beat.bpm || "",
      genre: beat.genre || "",
      price: beat.price || "",
      tags: beat.tags?.join(", ") || "",
      duration: beat.duration || "",
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this beat?")) return;

    try {
      await api.delete(`/beats/${id}`);
      MyToast.success("Beat deleted successfully!");
      fetchBeats();
    } catch (error) {
      console.error("Error deleting beat:", error);
      MyToast.error("Failed to delete beat");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      bpm: "",
      genre: "",
      price: "",
      tags: "",
      duration: "",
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
            Producer Dashboard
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
            {showForm ? "Cancel" : "Add New Beat"}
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
              {editingId ? "Edit Beat" : "Create New Beat"}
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
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
                <input
                  type="number"
                  placeholder="BPM"
                  value={formData.bpm}
                  onChange={(e) =>
                    setFormData({ ...formData, bpm: e.target.value })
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
                  placeholder="Genre"
                  value={formData.genre}
                  onChange={(e) =>
                    setFormData({ ...formData, genre: e.target.value })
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
                  type="number"
                  step="0.01"
                  placeholder="Price ($)"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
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
              </div>
              <input
                type="text"
                placeholder="Tags (comma separated)"
                value={formData.tags}
                onChange={(e) =>
                  setFormData({ ...formData, tags: e.target.value })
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
                type="number"
                placeholder="Duration (seconds)"
                value={formData.duration}
                onChange={(e) =>
                  setFormData({ ...formData, duration: e.target.value })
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
                  {editingId ? "Update" : "Create"} Beat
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

        {/* Beats List */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <p>Loading your beats...</p>
          </div>
        ) : beats.length === 0 ? (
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
              No beats yet
            </p>
            <p>Click "Add New Beat" to get started!</p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "20px",
            }}
          >
            {beats.map((beat) => (
              <div
                key={beat.id}
                style={{
                  backgroundColor: "var(--color3)",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "200px",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                >
                  <button
                    onClick={() =>
                      setPlayingId(playingId === beat.id ? null : beat.id)
                    }
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "50%",
                      border: "none",
                      backgroundColor: "rgba(255,255,255,0.2)",
                      color: "white",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    {playingId === beat.id ? (
                      <Pause size={24} />
                    ) : (
                      <Play size={24} />
                    )}
                  </button>
                  {beat.image && (
                    <img
                      src={beat.image}
                      alt={beat.title}
                      style={{
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        opacity: 0.3,
                        zIndex: 0,
                      }}
                    />
                  )}
                </div>
                <div style={{ padding: "20px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "start",
                      marginBottom: "12px",
                    }}
                  >
                    <h3 style={{ fontSize: "1.2rem", fontWeight: "600" }}>
                      {beat.title}
                    </h3>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        onClick={() => handleEdit(beat)}
                        style={{
                          padding: "6px",
                          borderRadius: "6px",
                          border: "none",
                          backgroundColor: "var(--color2)",
                          color: "var(--textcolor)",
                          cursor: "pointer",
                        }}
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(beat.id)}
                        style={{
                          padding: "6px",
                          borderRadius: "6px",
                          border: "none",
                          backgroundColor: "rgba(239, 68, 68, 0.2)",
                          color: "#ef4444",
                          cursor: "pointer",
                        }}
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p style={{ opacity: 0.7, marginBottom: "12px", fontSize: "14px" }}>
                    {beat.producer}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      flexWrap: "wrap",
                      marginBottom: "16px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "12px",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        backgroundColor: "var(--color2)",
                      }}
                    >
                      {beat.bpm} BPM
                    </span>
                    <span
                      style={{
                        fontSize: "12px",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        backgroundColor: "var(--color2)",
                      }}
                    >
                      {beat.genre}
                    </span>
                    {beat.tags?.slice(0, 2).map((tag, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: "12px",
                          padding: "4px 8px",
                          borderRadius: "4px",
                          backgroundColor: "var(--color2)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingTop: "16px",
                      borderTop: "1px solid var(--color2)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        color: "#667eea",
                      }}
                    >
                      ${beat.price}
                    </span>
                    <div style={{ display: "flex", gap: "8px", fontSize: "12px", opacity: 0.7 }}>
                      <span>Plays: {beat.plays || 0}</span>
                      <span>Likes: {beat.likes || 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProducerDashboard;
