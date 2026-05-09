import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:4000/register", {
        name,
        email,
        password
      });

      toast.success(res.data.message);
navigate("/login")
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <div>
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input placeholder="name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="email" onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="password" type="password" onChange={(e) => setPassword(e.target.value)} />

      <button type="submit">Register</button>
    </form>
    <Link to="login">login</Link>
    </div>
  );
}