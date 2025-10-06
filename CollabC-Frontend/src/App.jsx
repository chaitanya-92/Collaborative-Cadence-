  import React, { useEffect } from "react";
  import { useSelector } from "react-redux";

  import Navbar from './components/Navbar';
  import Sidebar from './components/Sidebar';
  import Display from './components/Display';
  import Sidebardown from './components/Sidebardown';
  import './App.css';

  const App = () => {
    const mode = useSelector((state) => state.theme.mode);

    useEffect(() => {
      if (mode === "dark") {
        document.documentElement.style.setProperty("--color2", "#121212");
        document.documentElement.style.setProperty("--color3", "#202020");
        document.documentElement.style.setProperty("--ccnav", "#1a1a1a");
        document.documentElement.style.setProperty("--textcolor", "#DCDCDC");
        document.documentElement.style.setProperty("--btncolor4", "#F0F0F0");
      } else {
        document.documentElement.style.setProperty("--color2", "#FFFFFF");
        document.documentElement.style.setProperty("--color3", "#FFFFFF");
        document.documentElement.style.setProperty("--ccnav", "#f0f0ff");
        document.documentElement.style.setProperty("--textcolor", "#121212");
        document.documentElement.style.setProperty("--btncolor4", "#000000");
      }
    }, [mode]);

    return (
      <div
        className="app-container"
        style={{ maxWidth: "100vw", height: "100vh", backgroundColor: "var(--color2)", overflow: "hidden" }}
      >
        {/* Navbar section */}
  
          <Navbar />
        

        <div className="w-full h-[90%] flex justify-between">
          {/* Sidebar section */}
          <div className='w-[20%] flex flex1 flex-col items-center justify-center z-99999900000'>
            <Sidebar />
            <Sidebardown />
          </div>

          {/* Main scrollable display section */}
          <div
            className="scrollable no-scrollbar mt-2 rounded-lg w-full h-full "
            style={{ backgroundColor: "var(--ccnav)" }}
          >
            <Display />
          </div>
        </div>
      </div>
    );
  };

  export default App;
