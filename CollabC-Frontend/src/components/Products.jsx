import React, { useState, useEffect } from "react";
import { ShoppingCart, Play, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api/api";
import { MyToast } from "../Atoms/MyToast";

const Products = () => {
  const [beats, setBeats] = useState([]);
  const [lyrics, setLyrics] = useState([]);
  const [activeTab, setActiveTab] = useState("beats");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, [activeTab]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      if (activeTab === "beats") {
        const response = await api.get("/beats");
        setBeats(response.data || []);
      } else {
        const response = await api.get("/lyrics");
        setLyrics(response.data || []);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      MyToast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item, type) => {
    // TODO: Implement cart functionality
    MyToast.success(`${type === "beat" ? "Beat" : "Lyrics"} added to cart!`);
  };

  const handleLike = (item, type) => {
    // TODO: Implement like functionality
    MyToast.info("Like functionality coming soon!");
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        padding: "40px",
        backgroundColor: "var(--ccnav)",
        color: "var(--textcolor)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h1 className="section-title" style={{ textAlign: "center" }}>
          Marketplace
        </h1>
        <p
          style={{
            textAlign: "center",
            opacity: 0.7,
            marginBottom: "40px",
            fontSize: "1.1rem",
          }}
        >
          Discover and purchase beats and lyrics from talented creators
        </p>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginBottom: "30px",
            borderBottom: "2px solid var(--color3)",
          }}
        >
          <button
            onClick={() => setActiveTab("beats")}
            style={{
              padding: "12px 24px",
              border: "none",
              background: "transparent",
              color: "var(--textcolor)",
              cursor: "pointer",
              fontWeight: "500",
              borderBottom: activeTab === "beats" ? "2px solid #667eea" : "2px solid transparent",
              marginBottom: "-2px",
            }}
          >
            Beats
          </button>
          <button
            onClick={() => setActiveTab("lyrics")}
            style={{
              padding: "12px 24px",
              border: "none",
              background: "transparent",
              color: "var(--textcolor)",
              cursor: "pointer",
              fontWeight: "500",
              borderBottom: activeTab === "lyrics" ? "2px solid #667eea" : "2px solid transparent",
              marginBottom: "-2px",
            }}
          >
            Lyrics
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <p>Loading products...</p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {activeTab === "beats" ? (
              beats.length === 0 ? (
                <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", opacity: 0.7 }}>
                  <p>No beats available yet.</p>
                </div>
              ) : (
                beats.map((beat) => (
                  <div
                    key={beat.id}
                    style={{
                      backgroundColor: "var(--color3)",
                      borderRadius: "16px",
                      overflow: "hidden",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      transition: "transform 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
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
                      <Play size={48} color="white" style={{ opacity: 0.8 }} />
                      <img
                        src={beat.image || "/src/assets/beat-thumbnails/btthmb1.jpeg"}
                        alt={beat.title}
                        style={{
                          position: "absolute",
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          opacity: 0.3,
                        }}
                      />
                    </div>
                    <div style={{ padding: "20px" }}>
                      <h3 style={{ fontSize: "1.2rem", fontWeight: "600", marginBottom: "8px" }}>
                        {beat.title}
                      </h3>
                      <p style={{ opacity: 0.7, marginBottom: "8px", fontSize: "14px" }}>
                        {beat.producer}
                      </p>
                      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
                        <span
                          style={{
                            fontSize: "12px",
                            padding: "4px 8px",
                            borderRadius: "4px",
                            backgroundColor: "var(--ccnav)",
                          }}
                        >
                          {beat.bpm} BPM
                        </span>
                        <span
                          style={{
                            fontSize: "12px",
                            padding: "4px 8px",
                            borderRadius: "4px",
                            backgroundColor: "var(--ccnav)",
                          }}
                        >
                          {beat.genre}
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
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
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button
                            onClick={() => handleLike(beat, "beat")}
                            style={{
                              padding: "8px",
                              borderRadius: "8px",
                              border: "none",
                              backgroundColor: "var(--ccnav)",
                              color: "var(--textcolor)",
                              cursor: "pointer",
                            }}
                          >
                            <Heart size={18} />
                          </button>
                          <button
                            onClick={() => handleAddToCart(beat, "beat")}
                            style={{
                              padding: "8px 16px",
                              borderRadius: "8px",
                              border: "none",
                              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                              color: "white",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                            }}
                          >
                            <ShoppingCart size={18} />
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )
            ) : (
              lyrics.length === 0 ? (
                <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", opacity: 0.7 }}>
                  <p>No lyrics available yet.</p>
                </div>
              ) : (
                lyrics.map((lyric) => (
                  <div
                    key={lyric.id}
                    style={{
                      backgroundColor: "var(--color3)",
                      borderRadius: "16px",
                      padding: "20px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      transition: "transform 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                  >
                    <h3 style={{ fontSize: "1.2rem", fontWeight: "600", marginBottom: "8px" }}>
                      {lyric.title}
                    </h3>
                    <p style={{ opacity: 0.7, marginBottom: "8px", fontSize: "14px" }}>
                      by {lyric.artist}
                    </p>
                    <p
                      style={{
                        opacity: 0.8,
                        marginBottom: "16px",
                        fontSize: "14px",
                        lineHeight: "1.5",
                      }}
                    >
                      {(lyric.description || lyric.content || "").substring(0, 100)}...
                    </p>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "1.3rem",
                          fontWeight: "bold",
                          color: "#667eea",
                        }}
                      >
                        ${lyric.price || "Free"}
                      </span>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          onClick={() => handleLike(lyric, "lyrics")}
                          style={{
                            padding: "8px",
                            borderRadius: "8px",
                            border: "none",
                            backgroundColor: "var(--ccnav)",
                            color: "var(--textcolor)",
                            cursor: "pointer",
                          }}
                        >
                          <Heart size={18} />
                        </button>
                        <button
                          onClick={() => handleAddToCart(lyric, "lyrics")}
                          style={{
                            padding: "8px 16px",
                            borderRadius: "8px",
                            border: "none",
                            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            color: "white",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          <ShoppingCart size={18} />
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;

