import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "./login.css";
export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:4000/login", {
        email,
        password
      });

      toast.success(res.data.message);

      navigate("/dashboard");

    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <div className="login">
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input placeholder="email" onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="password" type="password" onChange={(e) => setPassword(e.target.value)} />

      <button type="submit">Login</button>
    </form>
    </div>
  );
}