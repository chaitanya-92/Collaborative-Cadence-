import React, { useState, useRef, useEffect } from "react";
import {
  MoreHorizontal,
  ShoppingCart,
  UserPlus,
} from "lucide-react";
import api from "../api/api";
import "./homepage.css";

const BrowseArtists = () => {
  const dropRef = useRef(null);
  const [isOver, setIsOver] = useState(false);
  const [connectLater, setConnectLater] = useState([]);
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const response = await api.get("/artists/top");
        setArtists(response.data || []);
      } catch (error) {
        console.error("Error fetching artists:", error);
        setArtists([]);
      } finally {
        setLoading(false);
      }
    };

    fetchArtists();
  }, []);

  // Shuffle artists
  const shuffleArtists = () => {
    if (artists.length > 0) {
      const shuffled = [...artists].sort(() => 0.5 - Math.random());
      setArtists(shuffled);
    }
  };

  if (loading) {
    return (
      <div className="browse-wrapper">
        <div className="browse-header">
          <h2 className="section-title">🎧 Browse Artists</h2>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // Start dragging
  const handleDragStart = (e, artist) => {
    e.dataTransfer.setData("artistId", artist.id);
    e.currentTarget.classList.add("dragging");
  };

  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove("dragging");
  };

  // Drop logic
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsOver(false);
    const artistId = parseInt(e.dataTransfer.getData("artistId"));
    const droppedArtist = artists.find((a) => a.id === artistId);
    if (droppedArtist && !connectLater.some((c) => c.id === artistId)) {
      setConnectLater((prev) => [...prev, droppedArtist]);
    }
  };

  return (
    <div className="browse-wrapper">
      {/* ===== Header ===== */}
      <div className="browse-header">
        <div>
          <h2 className="section-title">🎧 Browse Artists</h2>
          <p>Drag artists to the right circle to connect later.</p>
        </div>
        <button className="shuffle-btn" onClick={shuffleArtists}>
          🔀 Shuffle Suggestions
        </button>
      </div>

      {/* ===== Content Area ===== */}
      <div className="browse-content">
        {/* ===== Left: Artist Canvas ===== */}
        <div className="artist-canvas">
          {artists.map((artist) => (
            <div
              key={artist.id}
              className="artist-draggable"
              draggable
              onDragStart={(e) => handleDragStart(e, artist)}
              onDragEnd={handleDragEnd}
            >
              <div className="artist-photo">
                <img src={artist.profilePhoto} alt={artist.name} />
              </div>
              <div className="artist-info">
                <h4>{artist.name}</h4>
                <p>{artist.type}</p>
              </div>
              <div className="artist-actions">
                <UserPlus size={16} />
                <ShoppingCart size={16} />
                <MoreHorizontal size={16} />
              </div>
            </div>
          ))}
        </div>

        {/* ===== Right: Connect Later ===== */}
        <div className="connect-later-section">
          <h3>Connect Later</h3>
          <p style={{ color: "#aaa", fontSize: "0.9rem" }}>
            Drag and drop artists here to save for future collaboration.
          </p>

          <div
            ref={dropRef}
            className={`connect-later-bundle ${isOver ? "drop-hover" : ""}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {connectLater.length > 0
              ? `${connectLater.length} Saved`
              : "🎯 Drop Here"}
          </div>

          <div className="connect-later-list">
            {connectLater.length > 0 ? (
              connectLater.map((artist) => (
                <div className="mini-card" key={artist.id}>
                  <img src={artist.profilePhoto} alt={artist.name} />
                  <div>
                    <h4>{artist.name}</h4>
                    <p>{artist.type}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>No artists added yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseArtists;
