import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addLyrics, removeLyrics } from "../Redux/Features/lyricsSlice";
import Model from "../Atoms/Model";
import useHover from "../Hooks/useHover";
import "./homepage.css";

const AddLyrics = () => {
  const [openModal, setOpenModal] = useState(false);
  const [currentLyrics, setCurrentLyrics] = useState({});
  const [addModal, setAddModal] = useState(false);
  const [newLyrics, setNewLyrics] = useState({
    title: "",
    artist: "",
    description: "",
  });

  const lyricsList = useSelector((state) => state.lyrics.list);
  const dispatch = useDispatch();

  // 📖 Open lyrics detail modal
  const handleOpenModal = (lyrics) => {
    setCurrentLyrics(lyrics);
    setOpenModal(true);
  };

  // ➕ Add new lyrics
  const handleAddLyrics = (e) => {
    e.preventDefault();
    if (!newLyrics.title || !newLyrics.artist || !newLyrics.description) return;

    dispatch(addLyrics(newLyrics));
    setNewLyrics({ title: "", artist: "", description: "" });
    setAddModal(false);
  };

  return (
    <section id="lyrics" className="lyrics-section">
      <div className="container">
        <h2 className="text-2xl font-bold mb-4">Shared Lyrics</h2>

        {/* Add Lyrics Button */}
        <button 
          type="button"
          className="cta mb-6"
          onClick={() => setAddModal(true)}
        >
          ➕ Add Lyrics
        </button>

        <div className="lyrics-grid">
          {lyricsList.map((item) => {
            const [hoverRef, isHovered] = useHover();

            return (
              <div
                key={item.id}
                ref={hoverRef}
                className="lyrics-item p-4 rounded-lg bg-[#1e1e1e] text-white"
                style={{
                  transform: isHovered ? "scale(1.03)" : "scale(1)",
                  boxShadow: isHovered ? "0 8px 15px rgba(0,0,0,0.2)" : "none",
                  transition: "all 0.3s ease",
                }}
              >
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="italic text-sm">{item.artist}</p>
                <p className="mt-2 text-gray-300">
                  {item.description.split(" ").slice(0, 15).join(" ")}...
                </p>

                <div className="flex justify-between mt-4">
                  <button
                    type="button"
                    className={`cta ${isHovered ? "blink" : ""}`}
                    onClick={() => handleOpenModal(item)}
                  >
                    Read More {isHovered && <span className="tap-icon">👇</span>}
                  </button>

                  <button
                    type="button"
                    className="cta bg-red-600 hover:bg-red-700"
                    onClick={() => dispatch(removeLyrics(item.id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 📖 Lyrics Details Modal */}
      <Model
        open={openModal}
        onClose={() => setOpenModal(false)}
        title={`${currentLyrics.title} — ${currentLyrics.artist}`}
        footer={
          <button
            type="button"
            className="cta"
            onClick={() => setOpenModal(false)}
          >
            Close
          </button>
        }
      >
        <p className="text-white leading-relaxed tracking-wide">
          {currentLyrics.description}
        </p>
      </Model>

      {/* ➕ Add Lyrics Modal */}
      <Model
        open={addModal}
        onClose={() => setAddModal(false)}
        title="Add New Lyrics"
        footer={
          <button
            type="button"
            className="cta"
            onClick={() => setAddModal(false)}
          >
            Cancel
          </button>
        }
      >
        <form onSubmit={handleAddLyrics} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Title"
            value={newLyrics.title}
            onChange={(e) =>
              setNewLyrics({ ...newLyrics, title: e.target.value })
            }
            className="p-2 rounded-md border border-gray-500 bg-[#2c2c2c] text-white"
          />
          <input
            type="text"
            placeholder="Artist"
            value={newLyrics.artist}
            onChange={(e) =>
              setNewLyrics({ ...newLyrics, artist: e.target.value })
            }
            className="p-2 rounded-md border border-gray-500 bg-[#2c2c2c] text-white"
          />
          <textarea
            placeholder="Description"
            rows="5"
            value={newLyrics.description}
            onChange={(e) =>
              setNewLyrics({ ...newLyrics, description: e.target.value })
            }
            className="p-2 rounded-md border border-gray-500 bg-[#2c2c2c] text-white"
          />
          <button type="submit" className="cta bg-green-600 hover:bg-green-700">
            Save
          </button>
        </form>
      </Model>
    </section>
  );
};

export default AddLyrics;
