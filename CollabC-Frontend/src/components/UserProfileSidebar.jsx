import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../Redux/Features/authSlice";
import { getUserDisplayRole } from "../utils/rbac";
import { MyToast } from "../Atoms/MyToast";
import "remixicon/fonts/remixicon.css";

const UserProfileSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const mode = useSelector((state) => state.theme.mode);

  const handleLogout = () => {
    dispatch(logout());
    MyToast.success("Logged out successfully");
    navigate("/login");
  };

  const getDashboardLink = () => {
    if (user?.role === "artist") {
      if (user?.artistType === "lyricist") {
        return "/lyricist-dashboard";
      } else if (user?.artistType === "producer") {
        return "/producer-dashboard";
      }
    }
    return null;
  };

  if (!user) return null;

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
        className={`fixed bottom-0 left-0 w-full md:w-64 m-2 rounded-xl shadow-md p-4 mt-10 bg-[var(--ccnav)] text-[var(--textcolor)] transform transition-transform duration-300
          ${isOpen ? "translate-y-0" : "translate-y-full"} md:translate-y-0 md:static`}
        style={{ maxHeight: "calc(100vh - 100px)", overflowY: "auto" }}
      >
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-6 pb-6 border-b" style={{ borderColor: "var(--color3)" }}>
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold mb-3"
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "#ffffff",
            }}
          >
            {user.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <h3 className="text-lg font-semibold mb-1">{user.name || "User"}</h3>
          <p className="text-sm opacity-70 mb-1">{user.email}</p>
          <span
            className="text-xs px-3 py-1 rounded-full"
            style={{
              backgroundColor: mode === "dark" ? "rgba(102, 126, 234, 0.2)" : "rgba(102, 126, 234, 0.1)",
              color: "#667eea",
            }}
          >
            {getUserDisplayRole(user)}
          </span>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-4 border-b" style={{ borderColor: "var(--color3)" }}>
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex-1 py-2 text-sm font-medium transition ${
              activeTab === "profile"
                ? "border-b-2"
                : "opacity-60 hover:opacity-100"
            }`}
            style={{
              borderBottomColor: activeTab === "profile" ? "#667eea" : "transparent",
            }}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`flex-1 py-2 text-sm font-medium transition ${
              activeTab === "settings"
                ? "border-b-2"
                : "opacity-60 hover:opacity-100"
            }`}
            style={{
              borderBottomColor: activeTab === "settings" ? "#667eea" : "transparent",
            }}
          >
            Settings
          </button>
        </div>

        {/* Profile Tab Content */}
        {activeTab === "profile" && (
          <nav className="flex flex-col gap-3">
            {/* Dashboard Link */}
            {getDashboardLink() && (
              <Link
                to={getDashboardLink()}
                className="navbar-link flex items-center gap-3 p-3 rounded-lg"
                style={{ backgroundColor: "var(--color3)" }}
              >
                <i className="ri-dashboard-line text-xl"></i>
                <span>My Dashboard</span>
              </Link>
            )}

            {/* My Content */}
            {(user.role === "artist" || user.artistType === "lyricist") && (
              <Link
                to="/addlyrics"
                className="navbar-link flex items-center gap-3 p-3 rounded-lg"
                style={{ backgroundColor: "var(--color3)" }}
              >
                <i className="ri-file-text-line text-xl"></i>
                <span>My Lyrics</span>
              </Link>
            )}

            {(user.role === "artist" || user.artistType === "producer") && (
              <Link
                to="/producer-dashboard"
                className="navbar-link flex items-center gap-3 p-3 rounded-lg"
                style={{ backgroundColor: "var(--color3)" }}
              >
                <i className="ri-music-2-line text-xl"></i>
                <span>My Beats</span>
              </Link>
            )}

            {/* Profile Link */}
            <Link
              to="/artist-profile"
              className="navbar-link flex items-center gap-3 p-3 rounded-lg"
              style={{ backgroundColor: "var(--color3)" }}
            >
              <i className="ri-user-line text-xl"></i>
              <span>View Profile</span>
            </Link>

            {/* Feed */}
            <Link
              to="/feed"
              className="navbar-link flex items-center gap-3 p-3 rounded-lg"
              style={{ backgroundColor: "var(--color3)" }}
            >
              <i className="ri-home-4-line text-xl"></i>
              <span>Feed</span>
            </Link>

            {/* Explore */}
            <Link
              to="/explore"
              className="navbar-link flex items-center gap-3 p-3 rounded-lg"
              style={{ backgroundColor: "var(--color3)" }}
            >
              <i className="ri-compass-3-line text-xl"></i>
              <span>Explore</span>
            </Link>
          </nav>
        )}

        {/* Settings Tab Content */}
        {activeTab === "settings" && (
          <nav className="flex flex-col gap-3">
            <button
              className="flex items-center gap-3 p-3 rounded-lg transition hover:opacity-80 text-left"
              style={{ backgroundColor: "var(--color3)" }}
            >
              <i className="ri-user-settings-line text-xl"></i>
              <span>Edit Profile</span>
            </button>
            <button
              className="flex items-center gap-3 p-3 rounded-lg transition hover:opacity-80 text-left"
              style={{ backgroundColor: "var(--color3)" }}
            >
              <i className="ri-lock-password-line text-xl"></i>
              <span>Change Password</span>
            </button>
            <button
              className="flex items-center gap-3 p-3 rounded-lg transition hover:opacity-80 text-left"
              style={{ backgroundColor: "var(--color3)" }}
            >
              <i className="ri-notification-line text-xl"></i>
              <span>Notifications</span>
            </button>
            <button
              className="flex items-center gap-3 p-3 rounded-lg transition hover:opacity-80 text-left"
              style={{ backgroundColor: "var(--color3)" }}
            >
              <i className="ri-shield-line text-xl"></i>
              <span>Privacy</span>
            </button>
          </nav>
        )}

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full mt-6 py-3 px-4 rounded-lg font-medium transition hover:opacity-80 flex items-center justify-center gap-2"
          style={{
            backgroundColor: mode === "dark" ? "rgba(239, 68, 68, 0.2)" : "#fee2e2",
            color: mode === "dark" ? "#fca5a5" : "#dc2626",
          }}
        >
          <i className="ri-logout-box-line"></i>
          <span>Logout</span>
        </button>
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

export default UserProfileSidebar;

