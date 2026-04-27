import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import TeacherLayout from "../components/TeacherLayout";
import "../styles/TeacherPages.css";

function TeacherStudents() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const snapshot = await getDocs(collection(db, "users"));

    const list = snapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(user => user.role === "student");

    setStudents(list);
  };

  return (
    <TeacherLayout>

      <h1 className="page-title">Students List</h1>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Roll No</th>
              <th>Class</th>
            </tr>
          </thead>

          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.rollNo || "-"}</td>
                <td>{student.className || "-"}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </TeacherLayout>
  );
}

export default TeacherStudents;