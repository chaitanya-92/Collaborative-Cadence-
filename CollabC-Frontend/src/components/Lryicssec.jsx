import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Model from "../Atoms/Model";
import useHover from "../Hooks/useHover";
import api from "../api/api";
import "./homepage.css";

// Separate component for lyrics item to fix hooks order issue
const LyricsItem = ({ item, onOpenModal }) => {
  const [hoverRef, isHovered] = useHover();

  return (
    <div
      ref={hoverRef}
      className="lyrics-item"
      style={{
        transform: isHovered ? "scale(1.03)" : "scale(1)",
        boxShadow: isHovered ? "0 8px 15px rgba(0,0,0,0.2)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div className="lyrics-content">
        <h3>{item.title}</h3> 
        <p>{item.artist || item.artistName}</p>
        <p>
          {(item.description || item.content || "")
            .split(" ")
            .slice(0, 15)
            .join(" ")}
          ...
        </p>
        <button
          className={`cta ${isHovered ? "blink" : ""}`}
          onClick={() => onOpenModal(item)}
        >
          Read More
          {isHovered && <span className="tap-icon">👇</span>}
        </button>
      </div>
    </div>
  );
};

const Lyricssec = () => {
  const [openModal, setOpenModal] = useState(false);
  const [currentLyrics, setCurrentLyrics] = useState({});
  const [lyricsList, setLyricsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLyrics = async () => {
      try {
        const response = await api.get("/lyrics");
        setLyricsList(response.data || []);
      } catch (error) {
        console.error("Error fetching lyrics:", error);
        setLyricsList([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLyrics();
  }, []);

  const handleOpenModal = (lyrics) => {
    setCurrentLyrics(lyrics);
    setOpenModal(true);
  };

  if (loading) {
    return (
      <section id="lyrics" className="lyrics-section">
        <div className="container">
          <h2 className="section-title">Uploaded Lyrics</h2>
          <p>Loading...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="lyrics" className="lyrics-section">
      <div className="container">
        <h2 className="section-title">Uploaded Lyrics</h2>
        <div className="lyrics-grid">
          {lyricsList.length === 0 ? (
            <p>No lyrics available</p>
          ) : (
            lyricsList.map((item) => (
              <LyricsItem
                key={item.id}
                item={item}
                onOpenModal={handleOpenModal}
              />
            ))
          )}
        </div>

        <div className="btsecbtm">
          <Link to="/Lyrics" className="view-all">
            View All
          </Link>
        </div>
      </div>
          
      <Model
        open={openModal}
        onClose={() => setOpenModal(false)}
        title={`${currentLyrics.title} — ${currentLyrics.artist || currentLyrics.artistName || "Unknown"}`}
        footer={
          <button className="cta" onClick={() => setOpenModal(false)}>
            DONE
          </button>
        }
      >
        <div className="mb-4">
          <p className="text-white leading-relaxed tracking-wide">
            {currentLyrics.content || currentLyrics.description || "No content available"}
          </p>
        </div>
      </Model>
    </section>
  );
};

export default Lyricssec;
