import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await API.post("/login", user);

    localStorage.setItem("userId", res.data.id);
    navigate("/home");
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input placeholder="Username"
        onChange={(e) => setUser({...user, username: e.target.value})} />

      <input type="password" placeholder="Password"
        onChange={(e) => setUser({...user, password: e.target.value})} />

      <button>Login</button>
    </form>
  );
}

export default Login;