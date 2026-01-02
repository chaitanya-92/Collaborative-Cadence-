import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../Redux/Features/themeSlice";
import { logout } from "../Redux/Features/authSlice";
import {
  Navbar as FlowNavbar,
  NavbarBrand,
  NavbarToggle,
  NavbarCollapse,
} from "flowbite-react";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const mode = useSelector((state) => state.theme.mode);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    if (profileOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileOpen]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };
  
  return (
    <FlowNavbar
      fluid
      rounded
      className="navbar !bg-[var(--ccnav)] !text-[var(--textcolor)] md:px-20 px-4 py-3 sticky top-0 z-50 shadow-lg "
    
    >
      {/* Brand */}
      <NavbarBrand as={Link} to="/" className="navbar-brand flex-shrink-0">
        <span className="self-center whitespace-nowrap text-xl sm:text-2xl font-bold navbar-logo">
          Collaborative Cadence
        </span>
      </NavbarBrand>

      {/* Right section: always visible */}
      <div className="flex items-center md:order-2 space-x-2 sm:space-x-4 md:space-x-6 flex-wrap gap-2">
        {/* User Profile / Auth */}
        {isAuthenticated && user ? (
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center justify-center hover:opacity-70 transition-all p-1 rounded-lg hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, var(--theme-gradient-start, var(--purple-gradient-start)) 0%, var(--theme-gradient-end, var(--purple-gradient-end)) 100%)',
                color: '#FFFFFF',
                border: 'none',
                minWidth: '36px',
                minHeight: '36px',
                width: '36px',
                height: '36px',
                boxShadow: '0 2px 8px rgba(141, 69, 213, 0.3)'
              }}
              aria-label="User profile menu"
            >
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {user.name.charAt(0).toUpperCase()}
              </div>
            </button>
            {profileOpen && (
              <div 
                className="absolute right-0 mt-2 w-56 bg-[var(--color2)] text-[var(--textcolor)] rounded-lg shadow-xl py-2 z-50 border animate-fadeIn"
                style={{
                  borderColor: 'var(--theme-border-light, rgba(224, 187, 228, 0.3))',
                  backgroundColor: 'var(--theme-modal, var(--purple-modal))'
                }}
              >
                <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color3)' }}>
                  <p className="text-sm font-semibold text-[var(--textcolor)]">{user.name}</p>
                  <p className="text-xs mt-1" style={{ color: 'var(--textcolor2)' }}>{user.email}</p>
                  <p 
                    className="text-xs mt-1 capitalize px-2 py-1 rounded-full inline-block"
                    style={{ 
                      color: 'var(--theme-accent-light, var(--pink-light))',
                      backgroundColor: 'rgba(141, 69, 213, 0.1)'
                    }}
                  >
                    {user.role}
                  </p>
                </div>
                <div className="py-1">
                  {user.role === "artist" && (
                    <Link
                      to="/addlyrics"
                      className="block px-4 py-2 hover:opacity-80 transition text-[var(--textcolor)]"
                      style={{ 
                        backgroundColor: 'transparent'
                      }}
                      onClick={() => setProfileOpen(false)}
                    >
                      <i className="ri-file-text-line mr-2"></i>My Lyrics
                    </Link>
                  )}
                  {user.role === "producer" && (
                    <Link
                      to="/lyricist-dashboard"
                      className="block px-4 py-2 hover:opacity-80 transition text-[var(--textcolor)]"
                      style={{ 
                        backgroundColor: 'transparent'
                      }}
                      onClick={() => setProfileOpen(false)}
                    >
                      <i className="ri-music-2-line mr-2"></i>My Beats
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      handleLogout();
                    }}
                    className="w-full text-left px-4 py-2 hover:opacity-80 transition text-red-400 hover:text-red-300"
                    style={{ 
                      backgroundColor: 'transparent'
                    }}
                  >
                    <i className="ri-logout-box-line mr-2"></i>Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex gap-1 sm:gap-2 flex-wrap">
            <Link to="/login" className="flex-shrink-0">
              <button className="cta px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm whitespace-nowrap">
                Sign In
              </button>
            </Link>
            <Link to="/signup" className="flex-shrink-0">
              <button className="cta px-3 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm whitespace-nowrap">
                Sign Up
              </button>
            </Link>
          </div>
        )}

        {/* Start Selling (only visible on md+) */}
        {isAuthenticated && (
          <Link to="/addlyrics" className="hidden md:block flex-shrink-0">
            <button className="cta px-3 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm whitespace-nowrap">
              Create Content
            </button>
          </Link>
        )}

        {/* Theme Toggle - Cycles through dark (purple), light, green */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full transition-colors hover:opacity-90 flex-shrink-0"
          style={{
            backgroundColor: mode === "dark" ? "#fff" : mode === "light" ? "#000" : "#22c55e",
            color: mode === "dark" ? "#000" : mode === "light" ? "#fff" : "#fff",
          }}
          aria-label="Toggle theme"
        >
          {mode === "dark" ? (
            <i className="ri-sun-line text-lg sm:text-xl"></i>
          ) : mode === "light" ? (
            <i className="ri-leaf-line text-lg sm:text-xl"></i>
          ) : (
            <i className="ri-moon-line text-lg sm:text-xl"></i>
          )}
        </button>

        {/* Mobile toggle button - Only visible on small devices */}
        <NavbarToggle className="md:hidden" />
      </div>

      {/* Collapsible links (right-aligned) */}
      <NavbarCollapse className="md:order-1 ml-auto">
        <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6">
          {isAuthenticated && (
            <>
              <Link to="/feed" className="navbar-link hover:opacity-70 py-2 md:py-0">
                Feed
              </Link>
              <Link to="/explore" className="navbar-link hover:opacity-70 py-2 md:py-0">
                Explore
              </Link>
            </>
          )}

          {/* Services Link */}
          <Link
            to="/services"
            className="navbar-link hover:opacity-70 py-2 md:py-0"
          >
            Services
          </Link>

          {/* Products Link */}
          <Link
            to="/products"
            className="navbar-link hover:opacity-70 py-2 md:py-0"
          >
            Products
          </Link>
        </div>
      </NavbarCollapse>
    </FlowNavbar>
  );
}

export default Navbar;
