import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../Redux/Features/themeSlice";
import {
  Navbar as FlowNavbar,
  NavbarBrand,
  NavbarToggle,
  NavbarCollapse,
} from "flowbite-react";

function Navbar() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);

  const [dropdownOpen1, setDropdownOpen1] = useState(false);
  const [dropdownOpen2, setDropdownOpen2] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <FlowNavbar
  fluid
  rounded
  className="!bg-[var(--ccnav)] !text-[var(--textcolor)] px-6 md:px-20"
>
  {/* Brand */}
  <NavbarBrand as={Link} to="/">
    <span className="self-center whitespace-nowrap text-xl font-semibold">
      CollabC
    </span>
  </NavbarBrand>

  {/* Right section: always visible */}
  <div className="flex items-center md:order-2 space-x-8">
    {/* Cart */}
    <div className="relative">
      <button onClick={() => setCartOpen(!cartOpen)}>
        <i className="ri-shopping-cart-line text-2xl"></i>
      </button>
      {cartOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-[var(--color2)] text-[var(--textcolor)] rounded-md shadow-lg py-2 z-50">
          <h3 className="px-4 py-2 font-semibold border-b border-[var(--color3)]">
            Your Cart
          </h3>
          <div className="px-4 py-2">
            <p>Item 1: $10</p>
            <p>Item 2: $20</p>
            <p>Item 3: $15</p>
          </div>
          <div className="border-t border-[var(--color3)] px-4 py-2 text-right">
            <p className="font-bold">Total: $45</p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-2">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>

    {/* Start Selling (only visible on md+) */}
    <Link to="/SignupArtist" className="hidden md:block">
      <button className="px-5 py-2 bg-gradient-to-br from-cyan-200 via-blue-300 to-indigo-400 text-black dark:text-white rounded-lg font-medium hover:opacity-90 transition">
        Start Selling
      </button>
    </Link>

    {/* Theme Toggle */}
    <button
      onClick={() => dispatch(toggleTheme())}
      className="w-10 h-10 flex items-center justify-center rounded-full transition-colors hover:opacity-90"
      style={{
        backgroundColor: mode === "dark" ? "#fff" : "#000",
        color: mode === "dark" ? "#000" : "#fff",
      }}
    >
      {mode === "dark" ? (
        <i className="ri-sun-line text-xl"></i>
      ) : (
        <i className="ri-moon-line text-xl"></i>
      )}
    </button>

    {/* Mobile toggle button */}
    <NavbarToggle />
  </div>

  {/* Collapsible links (right-aligned) */}
  <NavbarCollapse className="md:order-1 ml-auto">
    <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6">
      <Link to="/" className="hover:opacity-70 py-2 md:py-0">
        Feed
      </Link>
      <Link to="/explore" className="hover:opacity-70 py-2 md:py-0">
        Explore
      </Link>

      {/* Services Dropdown */}
      <div className="relative">
        <button
          onClick={() => setDropdownOpen1(!dropdownOpen1)}
          className="hover:opacity-70 flex items-center gap-1 py-2 md:py-0"
        >
          Services <i className="ri-arrow-down-s-line"></i>
        </button>
        {dropdownOpen1 && (
          <div className="absolute mt-2 w-48 bg-[var(--color2)] text-[var(--textcolor)] rounded-md shadow-lg z-50">
            <a href="#service1" className="block px-4 py-2 hover:bg-[var(--color3)]">Service 1</a>
            <a href="#service2" className="block px-4 py-2 hover:bg-[var(--color3)]">Service 2</a>
            <a href="#service3" className="block px-4 py-2 hover:bg-[var(--color3)]">Service 3</a>
          </div>
        )}
      </div>

      {/* Products Dropdown */}
      <div className="relative">
        <button
          onClick={() => setDropdownOpen2(!dropdownOpen2)}
          className="hover:opacity-70 flex items-center gap-1 py-2 md:py-0"
        >
          Products <i className="ri-arrow-down-s-line"></i>
        </button>
        {dropdownOpen2 && (
          <div className="absolute mt-2 w-48 bg-[var(--color2)] text-[var(--textcolor)] rounded-md shadow-lg z-50">
            <a href="#product1" className="block px-4 py-2 hover:bg-[var(--color3)]">Product 1</a>
            <a href="#product2" className="block px-4 py-2 hover:bg-[var(--color3)]">Product 2</a>
            <a href="#product3" className="block px-4 py-2 hover:bg-[var(--color3)]">Product 3</a>
          </div>
        )}
      </div>
    </div>
  </NavbarCollapse>
</FlowNavbar>

  );
}

export default Navbar;
