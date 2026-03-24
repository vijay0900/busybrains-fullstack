import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const navigate = useNavigate();   // ✅ inside component

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/auth/login?username=${username}&password=${password}`
      );

      localStorage.setItem("token", res.data);

      alert("Login Successful 🔥");

      navigate("/home");   // ✅ redirect after login

    } catch (err) {
      alert("Login Failed ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🔐 Login</h1>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;