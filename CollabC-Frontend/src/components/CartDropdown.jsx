import { useRef } from "react";
import useClickOutside from "../Hooks/useClickOutside"; // adjust path

export default function CartDropdown({ cartOpen, setCartOpen }) {
  const cartRef = useRef(null);

  // 👉 Close cart when clicking outside
  useClickOutside(cartRef, () => setCartOpen(false));

  if (!cartOpen) return null;

  return (
    <div
      ref={cartRef}
      className="absolute right-0 mt-2 w-64 bg-white text-black rounded-md shadow-lg py-2 z-50"
    >
      <h3 className="px-4 py-2 font-semibold border-b">Your Cart</h3>
      <div className="px-4 py-2">
        <p className="text-gray-700">Item 1: $10</p>
        <p className="text-gray-700">Item 2: $20</p>
        <p className="text-gray-700">Item 3: $15</p>
      </div>
      <div className="border-t px-4 py-2 text-right">
        <p className="font-bold">Total: $45</p>
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-2">
          Checkout
        </button>
      </div>
    </div>
  );
}
