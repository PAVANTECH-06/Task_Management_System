import React, { useState } from "react";
import API from "../api";

const Login = ({ setAuth }) => {
  const [data, setData] = useState({ username: "", password: "" });

  const handleLogin = async () => {
    try {
      const res = await API.post("/login", data);
      localStorage.setItem("token", res.data.access_token);
      setAuth(true);
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Username"
        onChange={(e) => setData({ ...data, username: e.target.value })} />
      <input type="password" placeholder="Password"
        onChange={(e) => setData({ ...data, password: e.target.value })} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;