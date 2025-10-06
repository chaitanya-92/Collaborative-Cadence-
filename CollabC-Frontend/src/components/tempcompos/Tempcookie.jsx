import React, { useState } from "react";
import Cookies from "js-cookie";

function Tempcookie() {
  const [username, setUsername] = useState("");

  const saveCookie = () => {
    Cookies.set("username", username, { expires: 7 });
    alert("Cookie saved!");
  };

  const getCookie = () => {
    const name = Cookies.get("username");
    alert(name ? `Cookie: ${name}` : "No cookie found");
  };

  return (
    <div>
      <input 
        value={username} 
        onChange={(e) => setUsername(e.target.value)} 
        placeholder="Enter username" 
      />
      <button onClick={saveCookie}>Save Cookie</button>
      <button onClick={getCookie}>Get Cookie</button>
    </div>
  );
}

export default Tempcookie;
