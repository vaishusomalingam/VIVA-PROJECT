import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs
} from "firebase/firestore";
import ParentLayout from "../components/ParentLayout";

function ParentReport() {

  const [marks, setMarks] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {

    const load = async () => {

      const user = auth.currentUser;

      const studentQuery = query(
        collection(db, "users"),
        where("parentEmail", "==", user.email)
      );

      const snap = await getDocs(studentQuery);
      if (snap.empty) return;

      const student = snap.docs[0].data();

      // 🔥 Marks
      const mq = query(
        collection(db, "marks"),
        where("rollNo", "==", student.rollNo)
      );

      const mres = await getDocs(mq);
      setMarks(mres.docs.map(d => d.data()));

      // 🔥 Attendance
      const aq = query(
        collection(db, "attendance"),
        where("rollNo", "==", student.rollNo)
      );

      const ares = await getDocs(aq);
      setAttendance(ares.docs.map(d => d.data()));

    };

    load();

  }, []);

  return (
    <ParentLayout>

      <h2>Child Report</h2>

      <h3>Marks</h3>
      {marks.map((m, i) => (
        <p key={i}>Marks: {m.marks}</p>
      ))}

      <hr />

      <h3>Attendance</h3>
      {attendance.map((a, i) => (
        <p key={i}>{a.date} - {a.status}</p>
      ))}

    </ParentLayout>
  );
}

export default ParentReport;