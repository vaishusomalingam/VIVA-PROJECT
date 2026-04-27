import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs
} from "firebase/firestore";
import ParentLayout from "../components/ParentLayout";
import "../styles/ParentAttendanceReport.css";

function ParentAttendanceReport() {

  const [attendance, setAttendance] = useState([]);
  const [total, setTotal] = useState(0);
  const [present, setPresent] = useState(0);
  const [absent, setAbsent] = useState(0);
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {

    const load = async () => {

      const user = auth.currentUser;
      if (!user) return;

      // 🔥 find student using parent email
      const studentQuery = query(
        collection(db, "users"),
        where("parentEmail", "==", user.email)
      );

      const snap = await getDocs(studentQuery);

      if (snap.empty) return;

      const student = snap.docs[0].data();

      // 🔥 fetch attendance
      const attQuery = query(
        collection(db, "attendance"),
        where("rollNo", "==", student.rollNo)
      );

      const res = await getDocs(attQuery);

      const list = res.docs.map(d => d.data());

      setAttendance(list);

      // 🔥 calculations
      const totalDays = list.length;
      const presentDays = list.filter(a => a.status === "Present").length;
      const absentDays = totalDays - presentDays;

      const percent = totalDays
        ? ((presentDays / totalDays) * 100).toFixed(2)
        : 0;

      setTotal(totalDays);
      setPresent(presentDays);
      setAbsent(absentDays);
      setPercentage(percent);

    };

    load();

  }, []);

  return (
    <ParentLayout>

      <div className="attendance-page">

  <h2 className="page-title">📊 Child Attendance Report</h2>

  {/* SUMMARY */}
  <div className="summary-grid">

    <div className="summary-card">
      <p>Total Days</p>
      <h3>{total}</h3>
    </div>

    <div className="summary-card present">
      <p>Present</p>
      <h3>{present}</h3>
    </div>

    <div className="summary-card absent">
      <p>Absent</p>
      <h3>{absent}</h3>
    </div>

    <div className="summary-card percent">
      <p>Attendance %</p>
      <h3>{percentage}%</h3>
    </div>

  </div>

  {/* DETAILS */}
  <h3 className="sub-title">📅 Detailed Attendance</h3>

  {attendance.length === 0 ? (
    <p className="no-data">No Data Available</p>
  ) : (
    <div className="attendance-list">
      {attendance.map((a, i) => (
        <div key={i} className="attendance-card">

          <div>
            <p className="date">{a.date}</p>
          </div>

          <div
            className={
              a.status === "Present"
                ? "status present"
                : "status absent"
            }
          >
            {a.status}
          </div>

        </div>
      ))}
    </div>
  )}

</div>
    </ParentLayout>
  );
}

export default ParentAttendanceReport;