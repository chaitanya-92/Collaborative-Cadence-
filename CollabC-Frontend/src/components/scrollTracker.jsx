// // ScrollTracker.jsx
// import { useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { setScrollY } from "../Redux/Features/scrollSlice";

// const ScrollTracker = () => {
//   const dispatch = useDispatch();
//   const scrollY = useSelector((state) => state.scroll.scrollY);

//   // Restore scroll on mount
//   useEffect(() => {
//     window.scrollTo(0, scrollY);
//   }, [scrollY]);

//   // Track scroll changes
//   useEffect(() => {
//     const handleScroll = () => dispatch(setScrollY(window.scrollY));
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [dispatch]);

//   return null; // invisible component
// };

// export default ScrollTracker;
