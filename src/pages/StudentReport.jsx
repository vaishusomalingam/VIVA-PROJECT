import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc
} from "firebase/firestore";
import StudentLayout from "../components/StudentLayout";

function StudentAttendanceReport() {

  const [attendance, setAttendance] = useState([]);
  const [total, setTotal] = useState(0);
  const [present, setPresent] = useState(0);
  const [absent, setAbsent] = useState(0);
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {

    const load = async () => {

      const user = auth.currentUser;
      if (!user) return;

      const snap = await getDoc(doc(db, "users", user.uid));
      const student = snap.data();

      // 🔥 get attendance
      const q = query(
        collection(db, "attendance"),
        where("rollNo", "==", student.rollNo)
      );

      const res = await getDocs(q);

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
    <StudentLayout>

      <h2>Attendance Report</h2>

      {/* 🔥 SUMMARY */}
      <div style={{ border: "1px solid gray", padding: 10, marginBottom: 20 }}>
        <p><b>Total Days:</b> {total}</p>
        <p><b>Present:</b> {present}</p>
        <p><b>Absent:</b> {absent}</p>
        <p><b>Attendance %:</b> {percentage}%</p>
      </div>

      {/* 🔥 DATE WISE */}
      <h3>Detailed Attendance</h3>

      {attendance.length === 0 ? (
        <p>No Data</p>
      ) : (
        attendance.map((a, i) => (
          <div key={i} style={{
            border: "1px solid #ccc",
            margin: 10,
            padding: 10
          }}>
            <p><b>Date:</b> {a.date}</p>
            <p><b>Status:</b> {a.status}</p>
          </div>
        ))
      )}

    </StudentLayout>
  );
}

export default StudentAttendanceReport;