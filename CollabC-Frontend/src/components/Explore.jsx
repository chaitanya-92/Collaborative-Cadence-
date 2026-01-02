import React, { useState, useEffect } from "react";
import { Search, Shuffle, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api/api";
import { MyToast } from "../Atoms/MyToast";
import "./homepage.css";

const Explore = () => {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchArtists();
  }, []);

  const fetchArtists = async () => {
    try {
      setLoading(true);
      const response = await api.get("/artists");
      setArtists(response.data || []);
    } catch (error) {
      console.error("Error fetching artists:", error);
      MyToast.error("Failed to load artists");
    } finally {
      setLoading(false);
    }
  };

  const handleShuffle = () => {
    setArtists([...artists.sort(() => 0.5 - Math.random())]);
  };

  const handleSearch = async () => {
    if (!query.trim()) {
      fetchArtists();
      return;
    }
    
    try {
      setLoading(true);
      const response = await api.get(`/artists/search?query=${encodeURIComponent(query)}`);
      setArtists(response.data || []);
    } catch (error) {
      console.error("Error searching artists:", error);
      MyToast.error("Failed to search artists");
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (artistId) => {
    try {
      // TODO: Implement connect/follow functionality
      MyToast.success("Connection request sent!");
    } catch (error) {
      MyToast.error("Failed to connect");
    }
  };

  const filtered = artists.filter((a) =>
    a.name?.toLowerCase().includes(query.toLowerCase()) ||
    a.genre?.toLowerCase().includes(query.toLowerCase()) ||
    a.type?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        padding: "30px",
        backgroundColor: "var(--ccnav)",
        color: "var(--textcolor)",
      }}
    >
      <div className="explore-header">
        <h2 className="section-title">
          Explore Artists & Creators
        </h2>
        <div className="explore-search-wrapper">
          <div className="n-input-box explore-search">
            <Search size={18} style={{ opacity: 0.6, color: "var(--textcolor2)" }} />
            <input
              type="text"
              placeholder="Search artists, genres, or types..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className="w-full"
              style={{
                border: "none",
                outline: "none",
                backgroundColor: "transparent",
              }}
            />
          </div>
          <button
            onClick={handleShuffle}
            className="cta explore-shuffle-btn"
            title="Shuffle"
          >
            <Shuffle size={18} />
          </button>
          <button
            onClick={handleSearch}
            className="cta explore-search-btn"
          >
            Search
          </button>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "var(--textcolor)" }}>
          <p>Loading artists...</p>
        </div>
      ) : (
        <div className="explore-grid">
          {filtered.length === 0 ? (
            <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", opacity: 0.7, color: "var(--textcolor2)" }}>
              <p>No artists found. Try a different search term.</p>
            </div>
          ) : (
            filtered.map((artist) => (
              <div
                key={artist.id}
                className="explore-card"
              >
                <img
                  src={artist.profilePhoto || `https://ui-avatars.com/api/?name=${artist.name}&size=200&background=667eea&color=fff`}
                  alt={artist.name}
                  className="explore-card-img"
                />
                <h4>{artist.name}</h4>
                <p style={{ color: "var(--textcolor2)" }}>
                  {artist.type || artist.genre}
                </p>
                {artist.verified && (
                  <span
                    style={{
                      display: "inline-block",
                      marginBottom: "12px",
                      fontSize: "12px",
                      color: "var(--theme-accent-light, var(--pink-light))",
                    }}
                  >
                    ✓ Verified
                  </span>
                )}
                <button
                  onClick={() => handleConnect(artist.id)}
                  className="cta connect-btn"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  <UserPlus size={16} />
                  Connect
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Explore;
