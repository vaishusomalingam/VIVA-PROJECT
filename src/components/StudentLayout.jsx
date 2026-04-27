import { Link, NavLink, useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import "../styles/StudentLayout.css";

function StudentLayout({ children }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  // 🔥 PROFILE
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) return;

      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) {
        setUserData(snap.data());
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="student-container">

      <div className="student-sidebar">

        {/* 🔥 PROFILE */}
        <div style={{ textAlign: "center", padding: "15px" }}>
          <img
            src={
              userData?.photo && userData.photo !== ""
                ? userData.photo
                : "https://ui-avatars.com/api/?name=" + (userData?.name || "Student")
            }
            alt="profile"
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "50%"
            }}
          />

          <h3>
            {userData ? (userData.name || "Student") : "Loading..."}
          </h3>

          <p style={{ fontSize: "12px", color: "gray" }}>
            {userData?.role?.toUpperCase()}
          </p>
        </div>

        <h3>Student Panel</h3>

        <NavLink to="/student">Dashboard</NavLink>
        <NavLink to="/student-attendance">Attendance</NavLink>
        <NavLink to="/student/assignments">Assignments</NavLink>

        {/* 🔥 OPTIONAL (future) */}
        {/* <NavLink to="/student/profile">Profile</NavLink> */}

        <button onClick={handleLogout}>Logout</button>
      </div>

      <div className="student-content">
        {children}
      </div>

    </div>
  );
}

export default StudentLayout;