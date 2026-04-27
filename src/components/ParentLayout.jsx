import { Link } from "react-router-dom";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import "../styles/ParentLayout.css";

function ParentLayout({ children }) {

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
    <div className="parent-container">

      {/* 🔥 Sidebar */}
      <div className="parent-sidebar">

        {/* 🔥 PROFILE */}
        <div style={{ textAlign: "center", padding: "15px" }}>
          <img
            src={
              userData?.photo && userData.photo !== ""
                ? userData.photo
                : "https://ui-avatars.com/api/?name=" + (userData?.name || "Parent")
            }
            alt="profile"
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "50%"
            }}
          />

          <h3>
            {userData ? (userData.name || "Parent") : "Loading..."}
          </h3>

          <p style={{ fontSize: "12px", color: "gray" }}>
            {userData?.role?.toUpperCase()}
          </p>
        </div>

        <h2>Parent Panel</h2>

        <Link to="/parent">Dashboard</Link>
        <Link to="/parent-notifications">Notifications</Link>
        <Link to="/parent-attendance">Attendance</Link>

        {/* 🔥 OPTIONAL */}
        {/* <Link to="/parent-report">Report Card</Link> */}

        <button onClick={() => window.location.href = "/"}>
          Logout
        </button>
      </div>

      {/* 🔥 Content */}
      <div className="parent-content">
        {children}
      </div>

    </div>
  );
}

export default ParentLayout;