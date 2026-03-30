import React, { useState } from "react";
import API from "../api";

const Signup = () => {
  const [data, setData] = useState({ username: "", password: "" });

  const handleSignup = async () => {
    try {
      await API.post("/signup", data);
      alert("Signup successful! Now login.");
    } catch {
      alert("Signup failed");
    }
  };

  return (
    <div>
      <h2>Signup</h2>
      <input placeholder="Username"
        onChange={(e) => setData({ ...data, username: e.target.value })} />
      <input type="password" placeholder="Password"
        onChange={(e) => setData({ ...data, password: e.target.value })} />
      <button onClick={handleSignup}>Signup</button>
    </div>
  );
};

export default Signup;