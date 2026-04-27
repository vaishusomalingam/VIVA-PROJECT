import { useState } from "react";
import { Link } from "react-router-dom";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import "../styles/Register.css";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const [rollNo, setRollNo] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [className, setClassName] = useState("");
  const [studentId, setStudentId] = useState("");

  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const userData = {
        name,
        email,
        role,
        rollNo: role === "student" ? rollNo : "",
        parentEmail: role === "student" ? parentEmail : "",
        className: role === "student" ? className : "",
        studentId: role === "parent" ? studentId : ""
      };

      await setDoc(doc(db, "users", userCredential.user.uid), userData);

      alert("Registered Successfully ✅");

      setName("");
      setEmail("");
      setPassword("");
      setRollNo("");
      setParentEmail("");
      setClassName("");
      setStudentId("");

    } catch (error) {
      alert(error.message);
    }

    setLoading(false);
  };

  return (
    <div className="register-container">
      <div className="register-card">

        <h2>Create Account</h2>
        <p className="subtitle">Join EduSync 🚀</p>

        <form onSubmit={handleRegister}>

          <div className="form-grid">

            {/* LEFT */}
            <div className="form-left">

              <div className="input-group">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <select value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="admin">Admin</option>
                  <option value="teacher">Teacher</option>
                  <option value="student">Student</option>
                  <option value="parent">Parent</option>
                </select>
              </div>

              {role === "student" && (
                <div className="input-group">
                  <input
                    type="text"
                    placeholder="Roll Number"
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    required
                  />
                </div>
              )}

            </div>

            {/* RIGHT */}
            <div className="form-right">

              {role === "student" && (
                <>
                  <div className="input-group">
                    <select
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      required
                    >
                      <option value="">Select Class</option>
                      <option value="10A">10A</option>
                      <option value="10B">10B</option>
                    </select>
                  </div>

                  <div className="input-group">
                    <input
                      type="email"
                      placeholder="Parent Email"
                      value={parentEmail}
                      onChange={(e) => setParentEmail(e.target.value)}
                      required
                    />
                  </div>
                </>
              )}

              {role === "parent" && (
                <div className="input-group">
                  <input
                    type="text"
                    placeholder="Student ID"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="input-group">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* BUTTON RIGHT SIDE */}
              <button className={`register-btn ${loading ? "loading" : ""}`}>
                {loading ? <div className="spinner"></div> : "Register"}
              </button>

            </div>

          </div>

          <p className="login-link">
            Already have account? <Link to="/">Login</Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Register;