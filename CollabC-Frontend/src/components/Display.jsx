  import { Routes, Route } from "react-router-dom";
  import Home from "./Home";
  import Beats from "./Beats";
  import Lyricssec from "./Lryicssec";
  import Artists from "./Artists";
  import Signup from "./Signup";
  import Login from "./Login.jsx";
  import SignupArtist from "./SignupArtist.jsx";
  import MemoDemo from "./MemoDemo.jsx"
  import LyricistDashboard from "./LyricistDashboard.jsx";
  import AddLyrics from "./AddLyrics.jsx"
  import Tempcookie from "./tempcompos/Tempcookie.jsx";

  import TempdataExtractor from "./TempdataExtractor.jsx";

  const Display = () => {
    return (
      <div className=" w-[100%] h-[90%] mt-2 rounded-lg mr-2">
   
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/beats" element={<Beats />} />
          <Route path="/lyrics" element={<Lyricssec />} />
          <Route path="/artists" element={<Artists />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signupartist" element={<SignupArtist />} />
          <Route path="/lyricist-dashboard" element={<LyricistDashboard />} />
        
          <Route path="/memodemo" element={<MemoDemo/>} />
        
          <Route path="/tempcookie" element={<Tempcookie/>} />

          <Route path="/addlyrics" element={<AddLyrics/>}></Route>

          <Route path="/Tempext" element={<TempdataExtractor/>}></Route>

        </Routes>
      </div>
    );
  };

  export default Display;
