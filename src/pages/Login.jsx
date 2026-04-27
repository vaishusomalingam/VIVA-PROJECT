import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  // ✅ STATES
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ✅ LOGIN FUNCTION
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const uid = userCredential.user.uid;
      const userDoc = await getDoc(doc(db, "users", uid));

      if (!userDoc.exists()) {
        alert("User data not found ❌");
        setLoading(false);
        return;
      }

      const userData = userDoc.data();

      // ✅ ROLE BASED NAVIGATION
      if (userData.role === "admin") {
        navigate("/admin");
      } else if (userData.role === "teacher") {
        navigate("/teacher");
      } else if (userData.role === "student") {
        navigate("/student");
      } else if (userData.role === "parent") {
        navigate("/parent");
      } else {
        alert("Invalid role ❌");
      }
    } catch (error) {
      alert("Login Failed ❌ " + error.message);
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>EduSync</h2>
        <p className="subtitle">Smart Academic Monitoring System</p>

        <form onSubmit={handleLogin}>

          {/* EMAIL */}
          <div className="input-group">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Email"
            />
          </div>

          {/* PASSWORD */}
          <div className="input-group password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Password"
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              👁️
            </span>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className={`login-btn ${loading ? "loading" : ""}`}
          >
            {loading ? <div className="spinner"></div> : "Login"}
          </button>

        </form>

        <p className="register-link">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;