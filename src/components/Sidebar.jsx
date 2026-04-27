import { Link } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar({ role }) {
  return (
    <div className="sidebar">
      <h2>EduSync</h2>

      {role === "student" && (
        <>
          <Link to="/student-attendance">Attendance</Link>
          <Link to="#">Marks</Link>
          <Link to="#">Profile</Link>
          
        </>
      )}

      {role === "teacher" && (
        <>
          <Link to="#">Mark Attendance</Link>
          <Link to="#">Upload Marks</Link>
          <Link to="#">Students</Link>
        </>
      )}

      {role === "admin" && (
        <>
          <Link to="#">Manage Users</Link>
          <Link to="#">Reports</Link>
        </>
      )}

      {role === "parent" && (
        <>
          <Link to="#">Child Attendance</Link>
          <Link to="#">Child Marks</Link>
        </>
      )}
    </div>
  );
}

export default Sidebar;