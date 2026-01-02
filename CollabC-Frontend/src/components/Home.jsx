import React, { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setScrollPosition } from "../Redux/Features/scrollSlice";
import Hero from "./Hero";
import Beats from "./Beats";
import Lyrics from "./Lryicssec";
import Features from "./Features";
import Footer from "./Footer";
import BrowseArtists from "./Artists";

const Home = () => {
  const containerRef = useRef(null);
  const dispatch = useDispatch();
  const scrollPosition = useSelector((state) => state.scroll.scrollPosition);

  // Restore scroll with smooth animation after a short delay
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const timeout = setTimeout(() => {
      container.scrollTo({
        top: scrollPosition,
        behavior: "smooth", // this triggers the sliding animation
      });
    }, 50); // adjust delay if needed

    return () => clearTimeout(timeout);
  }, [scrollPosition]);

  // Listen to scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => dispatch(setScrollPosition(container.scrollTop));

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [dispatch]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100vh",
        overflowY: "auto",
        scrollBehavior: "smooth",
        padding: "20px",
        boxSizing: "border-box",

      }}
    >
      <Hero />
      <hr />
      <Beats />
      <hr />
      <BrowseArtists />
      <hr />
      <Lyrics />
      <hr />
      <Features />
      <hr />
      <Footer />
    </div>
  );
};

export default Home;
