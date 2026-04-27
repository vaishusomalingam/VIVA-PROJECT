import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaSchool,
  FaSignOutAlt,
  FaBars
} from "react-icons/fa";
import { signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import "../styles/AdminLayout.css";
import { useEffect, useState } from "react";

function AdminLayout({ children }) {

  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [collapsed, setCollapsed] = useState(false);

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
    <div className="admin-wrapper">

      {/* SIDEBAR */}
      <div className={`admin-sidebar ${collapsed ? "collapsed" : ""}`}>

        {/* TOGGLE */}
        <div className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
          <FaBars />
        </div>

        {/* PROFILE */}
        <div className="profile-section">

          <img
            src={
              userData?.photo && userData.photo !== ""
                ? userData.photo
                : "https://ui-avatars.com/api/?name=" + (userData?.name || "Admin")
            }
            alt="profile"
          />

          {!collapsed && (
            <>
              <h3>{userData?.name || "Admin"}</h3>
              <p>{userData?.role?.toUpperCase()}</p>
            </>
          )}

        </div>

        {/* NAV */}
        <nav>

          <NavLink to="/admin" className="nav-item">
            <FaTachometerAlt />
            {!collapsed && <span>Dashboard</span>}
          </NavLink>

          <NavLink to="/admin/manage-users" className="nav-item">
            <FaUsers />
            {!collapsed && <span>Manage Users</span>}
          </NavLink>

          <NavLink to="/admin/create-class" className="nav-item">
            <FaSchool />
            {!collapsed && <span>Create Class</span>}
          </NavLink>

          <NavLink to="/admin/create-subject" className="nav-item">
            <FaSchool />
            {!collapsed && <span>Create Subject</span>}
          </NavLink>

          <div className="nav-item logout" onClick={handleLogout}>
            <FaSignOutAlt />
            {!collapsed && <span>Logout</span>}
          </div>

        </nav>

      </div>

      {/* MAIN */}
      <div className="admin-main">

      

        {/* CONTENT */}
        <div className="admin-content">
          {children}
        </div>

      </div>

    </div>
  );
}

export default AdminLayout;