import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import AdminLayout from "../components/AdminLayout";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUsers,
  FaSchool,
} from "react-icons/fa";
import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const [students, setStudents] = useState(0);
  const [teachers, setTeachers] = useState(0);
  const [parents, setParents] = useState(0);
  const [classes, setClasses] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const userSnapshot = await getDocs(collection(db, "users"));
    const users = userSnapshot.docs.map((doc) => doc.data());

    setStudents(users.filter((u) => u.role === "student").length);
    setTeachers(users.filter((u) => u.role === "teacher").length);
    setParents(users.filter((u) => u.role === "parent").length);

    const classSnapshot = await getDocs(collection(db, "classes"));
    setClasses(classSnapshot.size);
  };

  return (
    <AdminLayout>
      <div className="dashboard-container">

        {/* HEADER */}
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Overview of your system</p>
        </div>

        {/* STATS GRID */}
        <div className="stats-grid">

          <div className="stat-card">
            <div className="icon blue"><FaUserGraduate /></div>
            <div>
              <h4>Students</h4>
              <h2>{students}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="icon green"><FaChalkboardTeacher /></div>
            <div>
              <h4>Teachers</h4>
              <h2>{teachers}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="icon purple"><FaUsers /></div>
            <div>
              <h4>Parents</h4>
              <h2>{parents}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="icon orange"><FaSchool /></div>
            <div>
              <h4>Classes</h4>
              <h2>{classes}</h2>
            </div>
          </div>

        </div>

      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;