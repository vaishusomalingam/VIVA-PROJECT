import { useState, useEffect } from "react";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import TeacherLayout from "../components/TeacherLayout";
import "../styles/MarkAttendance.css";

function MarkAttendance() {

  const [className, setClassName] = useState("");
  const [students, setStudents] = useState([]);
  const [status, setStatus] = useState({});

  const fetchStudents = async () => {

    const snapshot = await getDocs(collection(db, "users"));

    const list = snapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(user =>
        user.role === "student" &&
        user.className === className
      );

    setStudents(list);
  };

  useEffect(() => {
    if (className) fetchStudents();
  }, [className]);

  const handleChange = (rollNo, value) => {
    setStatus({
      ...status,
      [rollNo]: value
    });
  };

  const saveAttendance = async () => {

    const today = new Date().toDateString();

    for (let student of students) {

      const studentStatus = status[student.rollNo];

      if (!studentStatus) continue;

      await addDoc(collection(db, "attendance"), {
        rollNo: student.rollNo,
        studentName: student.name,
        className,
        date: today,
        status: studentStatus
      });
    }

    alert("Attendance Saved ✅");
  };

  return (
    <TeacherLayout>

      <div className="manual-card">

        <h2>Manual Attendance</h2>

        <select
          value={className}
          onChange={(e) => setClassName(e.target.value)}
        >
          <option value="">Select Class</option>
          <option value="10A">10A</option>
          <option value="10B">10B</option>
        </select>

        {students.map(student => (
          <div key={student.id} className="student-row">

            <div>
              <strong>{student.rollNo}</strong> - {student.name}
            </div>

            <div>
              <button
                className="present-btn"
                onClick={() => handleChange(student.rollNo, "Present")}
              >
                Present
              </button>

              <button
                className="absent-btn"
                onClick={() => handleChange(student.rollNo, "Absent")}
              >
                Absent
              </button>
            </div>

          </div>
        ))}

        {students.length > 0 && (
          <button className="save-btn" onClick={saveAttendance}>
            Save Attendance
          </button>
        )}

      </div>

    </TeacherLayout>
  );
}

export default MarkAttendance;