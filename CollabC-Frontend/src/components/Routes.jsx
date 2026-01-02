import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home.jsx";
import Beats from "./Beats.jsx";
import Lyricssec from "./Lryicssec.jsx";
import Artists from "./Artists.jsx";
import Signup from "./SignupNew.jsx";
import Login from "./Login.jsx";
import SignupArtist from "./SignupArtist.jsx";
import LyricistDashboard from "./LyricistDashboard.jsx";
import ProducerDashboard from "./ProducerDashboard.jsx";
import AddLyrics from "./AddLyrics.jsx";
import Feed from "./Feed.jsx";
import Explore from "./Explore.jsx";
import Services from "./Services.jsx";
import Products from "./Products.jsx";
import ArtistProfile from "./ArtistProfile.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

const Display = () => {
  return (
    <div className="w-[100%] h-[90%] mt-2 rounded-lg mr-2">
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signupartist" element={<SignupArtist />} />

        {/* Protected routes */}
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/beats" element={<ProtectedRoute><Beats /></ProtectedRoute>} />
        <Route path="/lyrics" element={<ProtectedRoute><Lyricssec /></ProtectedRoute>} />
        <Route path="/artists" element={<ProtectedRoute><Artists /></ProtectedRoute>} />
        <Route path="/lyricist-dashboard" element={<ProtectedRoute requiredRole="lyricist"><LyricistDashboard /></ProtectedRoute>} />
        <Route path="/producer-dashboard" element={<ProtectedRoute requiredRole="producer"><ProducerDashboard /></ProtectedRoute>} />
        <Route path="/addlyrics" element={<ProtectedRoute requiredRole={["lyricist", "artist"]}><AddLyrics /></ProtectedRoute>} />
        <Route path="/feed" element={<ProtectedRoute><Feed /></ProtectedRoute>} />
        <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
        <Route path="/services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
        <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
        <Route path="/artist-profile" element={<ProtectedRoute><ArtistProfile /></ProtectedRoute>} />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default Display;