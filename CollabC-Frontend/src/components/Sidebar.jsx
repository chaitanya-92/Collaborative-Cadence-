import { Link } from 'react-router-dom';
import { useState } from 'react';
import "remixicon/fonts/remixicon.css";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger Button for small devices */}
      <button
        className="mobile-menu-toggle md:hidden p-2 m-2 rounded-lg bg-[var(--color3)] text-[var(--textcolor)]"
        onClick={() => setIsOpen(!isOpen)}
      >
        <i className="ri-menu-line text-xl"></i>
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 p-4 shadow-md bg-[var(--ccnav)] text-[var(--textcolor)] transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:static md:h-auto md:w-64 md:mt-0`}
        style={{
          borderTop: 'md' ? 'none' : 'none'
        }}
      >
        <h2 className="text-xl font-semibold mb-6 w-full text-center border-b border-[var(--color3)] pb-2">
          Menu
        </h2>

        <nav className="flex flex-col gap-4 w-full p-4 rounded-lg shadow-inner bg-[var(--color3)]">
          <Link to="/" className="navbar-link flex items-center gap-2 py-2">
            <i className="ri-home-4-line"></i> Home
          </Link>
          <Link to="/artists" className="navbar-link flex items-center gap-2 py-2">
            <i className="ri-user-3-line"></i> Artists
          </Link>
          <Link to="/beats" className="navbar-link flex items-center gap-2 py-2">
            <i className="ri-music-2-line"></i> Beats
          </Link>
          <Link to="/lyrics" className="navbar-link flex items-center gap-2 py-2">
            <i className="ri-sticky-note-line"></i> Lyrics
          </Link>
        </nav>
      </div>

      {/* Overlay when sidebar is open on small devices */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-10 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Sidebar;
