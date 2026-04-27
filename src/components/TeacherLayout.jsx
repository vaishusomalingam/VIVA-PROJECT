import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaClipboardCheck,
  FaUsers,
  FaSignOutAlt,
  FaQrcode,
  FaBell   // 🔥 NEW ICON
} from "react-icons/fa";

import { signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import "../styles/TeacherLayout.css";

function TeacherLayout({ children }) {

  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  useEffect(() => {

    const unsubscribe = auth.onAuthStateChanged(async (user) => {

      if (!user) return;

      try {
        const snap = await getDoc(doc(db, "users", user.uid));

        if (snap.exists()) {
          setUserData(snap.data());
        }

      } catch (err) {
        console.error(err);
      }

    });

    return () => unsubscribe();

  }, []);

  return (
    <div className="teacher-wrapper">

      {/* 🔥 SIDEBAR */}
      <div className="teacher-sidebar">

        {/* PROFILE */}
        <div className="profile-section">

          <img
            src={
              userData?.photo && userData.photo !== ""
                ? userData.photo
                : "https://ui-avatars.com/api/?name=" + (userData?.name || "Teacher")
            }
            alt="profile"
          />

          <h3>
            {userData
              ? (userData.name || userData.username || "Teacher")
              : "Loading..."}
          </h3>

          <p>{userData?.role?.toUpperCase() || "TEACHER"}</p>

        </div>

        {/* NAVIGATION */}
        <nav>

          <NavLink to="/teacher" className="nav-item">
            <FaTachometerAlt /> <span>Dashboard</span>
          </NavLink>

          <NavLink to="/teacher/session" className="nav-item">
            <FaClipboardCheck /> <span>Start Session</span>
          </NavLink>

          <NavLink to="/teacher/scan" className="nav-item">
            <FaQrcode /> <span>Scan QR</span>
          </NavLink>

          <NavLink to="/teacher/manual" className="nav-item">
            <FaUsers /> <span>Manual Attendance</span>
          </NavLink>

          <NavLink to="/teacher/report" className="nav-item">
            <FaClipboardCheck /> <span>Report</span>
          </NavLink>

          <NavLink to="/teacher/create-activity" className="nav-item">
            <FaUsers /> <span>Create Activity</span>
          </NavLink>

          {/* 🔥 NEW PTA LINK */}
          <NavLink to="/teacher-pta" className="nav-item">
            <FaBell /> <span>PTA Notification</span>
          </NavLink>

          <div className="nav-item logout" onClick={handleLogout}>
            <FaSignOutAlt /> <span>Logout</span>
          </div>

        </nav>

      </div>

      {/* 🔥 MAIN CONTENT */}
      <div className="teacher-content">
        {children}
      </div>

    </div>
  );
}

export default TeacherLayout;