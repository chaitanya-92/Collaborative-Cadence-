import React, { useState, useEffect } from "react";
import { NInputBox } from "../Atoms/NInputBox";
import api from "../api/api";

const Hero = () => {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [topArtists, setTopArtists] = useState([]);
  const [loadingSearch, setLoadingSearch] = useState(false); // separate loading for search
  const [loadingTop, setLoadingTop] = useState(false);       // separate loading for top artists
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  // Debounce input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);
    return () => clearTimeout(handler);
  }, [search]);

  // Search API call
  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setResults([]);
      return;
    }
    setLoadingSearch(true);

    api
      .get(`/artists/search?query=${debouncedSearch}`)
      .then((res) => setResults(res.data))
      .catch((err) => console.log("Error fetching artists:", err))
      .finally(() => setLoadingSearch(false));
  }, [debouncedSearch]);

  // Fetch top artists once on mount
  useEffect(() => {
    setLoadingTop(true);

    api
      .get("/artists/top") // calls topArtists.js endpoint
      .then((res) => setTopArtists(res.data))
      .catch((err) => console.log("Error fetching top artists:", err))
      .finally(() => setLoadingTop(false));
  }, []);

  return (
    <section className="hero flex flex-col items-center justify-center">
      <h2 className="text-3xl font-bold text-textcolor">
        Seamless Music Collaboration for <br />
        <span className="typewriter"></span>
      </h2>

      <p className="mt-2 max-w-lg text-textcolor">
        Join the ultimate platform where creativity meets technology.
      </p>

      <div className="mt-4 flex flex-col gap-4 items-center w-full md:w-[40%] relative">
        <NInputBox
          placeholder="Search for an artist..."
          value={search}
          onChange={(val) => setSearch(val)}
          className="w-full"
        />

        {search.trim() && (
          <ul className="absolute top-full mt-2 w-full rounded-lg shadow p-4 max-h-40 overflow-y-auto z-10">
            {loadingSearch ? (
              <li>Loading...</li>
            ) : results.length > 0 ? (
              results.map((artist) => <li key={artist.id}>{artist.name}</li>)
            ) : (
              <li>No results found</li>
            )}
          </ul>
        )}

        {/* Display Top Artists */}
        {/* <div className="mt-6 w-full md:w-[40%]">
          <h3 className="text-xl font-semibold text-textcolor">Top Artists</h3>
          <ul className="mt-2 rounded-lg shadow p-4 max-h-40 overflow-y-auto">
            {loadingTop ? (
              <li>Loading top artists...</li>
            ) : topArtists.length > 0 ? (
              topArtists.map((artist) => <li key={artist.id}>{artist.name}</li>)
            ) : (
              <li>No top artists found</li>
            )}
          </ul>
        </div> */}
      </div>
    </section>
  );
};

export default Hero;
