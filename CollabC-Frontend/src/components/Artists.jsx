import React from "react";
import { Link } from "react-router-dom";
import './homepage.css';

const Artists = () => {
  const artists = [
    { id: 1, name: "Alice Johnson", type: "Guitarist", profilePhoto: "https://i.pravatar.cc/150?img=1" },
    { id: 2, name: "Bob Smith", type: "Producer", profilePhoto: "https://i.pravatar.cc/150?img=2" },
    { id: 3, name: "Catherine Lee", type: "Drummer", profilePhoto: "https://i.pravatar.cc/150?img=3" },
    { id: 4, name: "David Brown", type: "Vocalist", profilePhoto: "https://i.pravatar.cc/150?img=4" },
    { id: 5, name: "Eva Green", type: "Bassist", profilePhoto: "https://i.pravatar.cc/150?img=5" },
    
  ];

  const handleConnect = (artistName) => {
    alert(`Connection request sent to ${artistName}!`);
  };

  return (
    <section className="artists-section">
      <h2>Our Artists</h2>

      <div className="artists-grid scrollable-content">
        {artists.map((artist) => (
          <div key={artist.id} className="artist-item">
            <img
              src={artist.profilePhoto}
              alt={artist.name}
              className="artist-photo"
            />
            <h3>{artist.name}</h3>
            <p>{artist.type}</p>
            <button className="cta" onClick={() => handleConnect(artist.name)}>
              Connect
            </button>
          </div> 
        ))}
      </div>

     
    </section>
  );
};

export default Artists;
