import { Link } from 'react-router-dom';
import { useState } from 'react';
import "remixicon/fonts/remixicon.css";

const Sidebardown = () => {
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
        className={`fixed bottom-0 left-0 w-full md:w-64  m-2 rounded-xl shadow-md p-4 mt-10 bg-[var(--ccnav)] text-[var(--textcolor)] transform transition-transform duration-300
          ${isOpen ? "translate-y-0" : "translate-y-full"} md:translate-y-0 md:static`}
      >
        <nav className="flex flex-col gap-6 w-full p-6 rounded-lg shadow-inner bg-[var(--color3)]">
          <h2 className="text-lg font-medium w-full text-center">Join With Us</h2>
          <Link to="/Signup" className="w-full">
            <button className="cta flex justify-center items-center gap-2 w-full">
              SignUp Here <i className="ri-arrow-right-up-line"></i>
            </button>
          </Link>

          <h2 className="text-lg font-medium w-full text-center">Existing User?</h2>
          <Link to="/Login" className="w-full">
            <button className="cta flex justify-center items-center gap-2 w-full">
              SignIn <i className="ri-arrow-right-up-line"></i>
            </button>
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

export default Sidebardown;
