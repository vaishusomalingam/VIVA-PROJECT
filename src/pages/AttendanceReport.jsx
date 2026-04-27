import { useState } from "react";
import {
  collection,
  getDocs,
  query,
  where
} from "firebase/firestore";
import { db } from "../firebase";
import TeacherLayout from "../components/TeacherLayout";
import "../styles/Report.css";

function AttendanceReport() {

  const [className, setClassName] = useState("");
  const [report, setReport] = useState([]);

  const generateReport = async () => {

    if (!className) return;

    const studentQuery = query(
      collection(db, "users"),
      where("className", "==", className),
      where("role", "==", "student")
    );

    const studentSnapshot = await getDocs(studentQuery);

    const students = studentSnapshot.docs.map(doc => doc.data());

    const attendanceSnapshot = await getDocs(collection(db, "attendance"));

    const data = students.map(student => {

      const records = attendanceSnapshot.docs
        .map(doc => doc.data())
        .filter(a => a.rollNo === student.rollNo);

      const present = records.filter(r => r.status === "Present").length;
      const absent = records.filter(r => r.status === "Absent").length;
      const total = present + absent;

      const percentage =
        total > 0 ? ((present / total) * 100).toFixed(1) : 0;

      return {
        ...student,
        present,
        absent,
        percentage
      };
    });

    setReport(data);
  };

  return (
    <TeacherLayout>
      <div className="report-card">
        <h2>Attendance Report</h2>

        <select
          value={className}
          onChange={(e) => setClassName(e.target.value)}
        >
          <option value="">Select Class</option>
          <option value="10A">10A</option>
          <option value="10B">10B</option>
        </select>

        <button onClick={generateReport}>
          Generate Report
        </button>

        {report.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Present</th>
                <th>Absent</th>
                <th>%</th>
              </tr>
            </thead>
            <tbody>
              {report.map((student, index) => (
                <tr key={index}>
                  <td>{student.rollNo}</td>
                  <td>{student.name}</td>
                  <td>{student.present}</td>
                  <td>{student.absent}</td>
                  <td>{student.percentage}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </TeacherLayout>
  );
}

export default AttendanceReport;