import React from "react";
import "./homepage.css";

const ArtistProfile = ({ artist, onClose }) => {
  if (!artist) return null;

  return (
    <div className="artist-profile-overlay" onClick={onClose}>
      <div
        className="artist-profile-card"
        onClick={(e) => e.stopPropagation()} // Prevent close when clicking inside
      >
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>
        <div className="profile-header">
          <img
            src={artist.profilePhoto}
            alt={artist.name}
            className="profile-photo-large"
          />
          <div className="profile-info">
            <h2>{artist.name}</h2>
            <p>{artist.type}</p>
          </div>
        </div>

        <div className="profile-body">
          <h3>About</h3>
          <p>{artist.description}</p>

          <h3>Socials</h3>
          <ul>
            <li>
              Instagram: @{artist.name.replace(" ", "_").toLowerCase()}
            </li>
            <li>Spotify: {artist.name}</li>
            <li>SoundCloud: {artist.name}</li>
          </ul>
        </div>

        <div className="profile-footer">
          <button className="connect-btn">🤝 Connect</button>
          <button className="collab-btn">🎶 Collaborate</button>
        </div>
      </div>
    </div>
  );
};

export default ArtistProfile;
