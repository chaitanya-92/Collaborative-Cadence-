import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Display from "./components/Routes";
import Sidebardown from "./components/Sidebardown";
import UserProfileSidebar from "./components/UserProfileSidebar";
import "./App.css";

  const App = () => {
    const mode = useSelector((state) => state.theme.mode);
    const { isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
      if (mode === "dark") {
        // Purple theme colors
        document.documentElement.style.setProperty("--color2", "#110C1C");
        document.documentElement.style.setProperty("--color3", "#1F172B");
        document.documentElement.style.setProperty("--ccnav", "#1F172B");
        document.documentElement.style.setProperty("--textcolor", "#FFFFFF");
        document.documentElement.style.setProperty("--textcolor2", "#A0A0A0");
        document.documentElement.style.setProperty("--btncolor4", "#8D45D5");
        // Purple theme accents
        document.documentElement.style.setProperty("--theme-accent", "#8D45D5");
        document.documentElement.style.setProperty("--theme-accent-light", "#FF69B4");
        document.documentElement.style.setProperty("--theme-gradient-start", "#6A1B9A");
        document.documentElement.style.setProperty("--theme-gradient-end", "#9C27B0");
        document.documentElement.style.setProperty("--theme-button-bg", "#3F1B6B");
        document.documentElement.style.setProperty("--theme-modal", "#2C074C");
        document.documentElement.style.setProperty("--theme-border-light", "#E0BBE4");
        // RGB values for rgba() usage
        document.documentElement.style.setProperty("--theme-accent-rgb", "141, 69, 213");
        document.documentElement.style.setProperty("--theme-accent-light-rgb", "255, 105, 180");
      } else if (mode === "light") {
        // Light theme colors
        document.documentElement.style.setProperty("--color2", "#FFFFFF");
        document.documentElement.style.setProperty("--color3", "#FFFFFF");
        document.documentElement.style.setProperty("--ccnav", "#f0f0ff");
        document.documentElement.style.setProperty("--textcolor", "#121212");
        document.documentElement.style.setProperty("--textcolor2", "#666666");
        document.documentElement.style.setProperty("--btncolor4", "#000000");
        // Light theme accents (using blue)
        document.documentElement.style.setProperty("--theme-accent", "#3b82f6");
        document.documentElement.style.setProperty("--theme-accent-light", "#60a5fa");
        document.documentElement.style.setProperty("--theme-gradient-start", "#3b82f6");
        document.documentElement.style.setProperty("--theme-gradient-end", "#8b5cf6");
        document.documentElement.style.setProperty("--theme-button-bg", "#e0e7ff");
        document.documentElement.style.setProperty("--theme-modal", "#f0f0ff");
        document.documentElement.style.setProperty("--theme-border-light", "#c7d2fe");
        // RGB values
        document.documentElement.style.setProperty("--theme-accent-rgb", "59, 130, 246");
        document.documentElement.style.setProperty("--theme-accent-light-rgb", "96, 165, 250");
      } else if (mode === "green") {
        // Green theme colors
        document.documentElement.style.setProperty("--color2", "#0A1F0A");
        document.documentElement.style.setProperty("--color3", "#1A3A1A");
        document.documentElement.style.setProperty("--ccnav", "#1A3A1A");
        document.documentElement.style.setProperty("--textcolor", "#FFFFFF");
        document.documentElement.style.setProperty("--textcolor2", "#86efac");
        document.documentElement.style.setProperty("--btncolor4", "#22c55e");
        // Green theme accents
        document.documentElement.style.setProperty("--theme-accent", "#22c55e");
        document.documentElement.style.setProperty("--theme-accent-light", "#4ade80");
        document.documentElement.style.setProperty("--theme-gradient-start", "#16a34a");
        document.documentElement.style.setProperty("--theme-gradient-end", "#22c55e");
        document.documentElement.style.setProperty("--theme-button-bg", "#14532d");
        document.documentElement.style.setProperty("--theme-modal", "#1F4A1F");
        document.documentElement.style.setProperty("--theme-border-light", "#86efac");
        // RGB values
        document.documentElement.style.setProperty("--theme-accent-rgb", "34, 197, 94");
        document.documentElement.style.setProperty("--theme-accent-light-rgb", "74, 222, 128");
      }
    }, [mode]);

    return (
      <div
        className="app-container"
        style={{ maxWidth: "100vw", height: "100vh", backgroundColor: "var(--color2)", overflow: "hidden" }}
      >
        {/* Navbar section */}
        <Navbar />

        {/* Spacer between Navbar and Sidebar */}
        <div className="navbar-sidebar-spacer hidden md:block w-full" />

        <div className="w-full h-[90%] flex flex-col md:flex-row justify-between">
          {/* Sidebar section - Hidden on mobile, shown on desktop */}
          <div className='hidden md:flex md:w-[20%] lg:w-[18%] flex-col items-center justify-center z-99999900000 sidebar-container'>
            <Sidebar />
            {isAuthenticated ? <UserProfileSidebar /> : <Sidebardown />}
          </div>

          {/* Main scrollable display section */}
          <div
            className="scrollable no-scrollbar mt-2 md:mt-2 rounded-lg w-full md:w-[80%] lg:w-[82%] h-full"
            style={{ backgroundColor: "var(--ccnav)" }}
          >
            <Display />
          </div>
        </div>
      </div>
    );
  };

  export default App;
