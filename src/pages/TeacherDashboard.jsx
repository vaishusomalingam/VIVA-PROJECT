import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import TeacherLayout from "../components/TeacherLayout";
import {
  FaUsers,
  FaSchool,
  FaClipboardCheck
} from "react-icons/fa";
import "../styles/TeacherDashboard.css";

function TeacherDashboard() {

  const [students, setStudents] = useState(0);
  const [classes, setClasses] = useState(0);
  const [attendance, setAttendance] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {

      // USERS
      const usersSnap = await getDocs(collection(db, "users"));
      const studentCount = usersSnap.docs.filter(
        u => u.data().role === "student"
      ).length;
      setStudents(studentCount);

      // CLASSES
      const classSnap = await getDocs(collection(db, "classes"));
      setClasses(classSnap.size);

      // ATTENDANCE
      const attendanceSnap = await getDocs(collection(db, "attendance"));
      setAttendance(attendanceSnap.size);

    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  return (
    <TeacherLayout>

      <div className="teacher-dashboard">

        <h1 className="page-title">Teacher Dashboard</h1>

        <div className="dashboard-grid">

          {/* STUDENTS */}
          <div className="dashboard-card blue">
            <div className="card-top">
              <FaUsers className="card-icon" />
              <h3>Total Students</h3>
            </div>
            <p>{students}</p>
          </div>

          {/* CLASSES */}
          <div className="dashboard-card green">
            <div className="card-top">
              <FaSchool className="card-icon" />
              <h3>Total Classes</h3>
            </div>
            <p>{classes}</p>
          </div>

          {/* ATTENDANCE */}
          <div className="dashboard-card purple">
            <div className="card-top">
              <FaClipboardCheck className="card-icon" />
              <h3>Attendance Records</h3>
            </div>
            <p>{attendance}</p>
          </div>

        </div>

      </div>

    </TeacherLayout>
  );
}

export default TeacherDashboard;