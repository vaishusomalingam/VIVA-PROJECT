import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc
} from "firebase/firestore";
import { db } from "../firebase";
import TeacherLayout from "../components/TeacherLayout";

function TeacherMarks() {

  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});

  useEffect(() => {

    const loadStudents = async () => {

      const snap = await getDocs(collection(db, "users"));

      const list = snap.docs
        .map(doc => doc.data())
        .filter(u => u.role === "student");

      setStudents(list);
    };

    loadStudents();

  }, []);

  const handleChange = (rollNo, value) => {
    setMarks(prev => ({
      ...prev,
      [rollNo]: value
    }));
  };

  const submitMarks = async () => {

    for (let rollNo in marks) {

      await addDoc(collection(db, "marks"), {
        rollNo,
        marks: marks[rollNo],
        date: new Date()
      });

    }

    alert("Marks Saved ✅");
  };

  return (
    <TeacherLayout>

      <h2>Enter Marks</h2>

      {students.map(s => (
        <div key={s.rollNo} style={{ margin: 10 }}>

          <p>{s.name} ({s.rollNo})</p>

          <input
            type="number"
            placeholder="Enter marks"
            onChange={(e) => handleChange(s.rollNo, e.target.value)}
          />

        </div>
      ))}

      <button onClick={submitMarks}>
        Submit Marks
      </button>

    </TeacherLayout>
  );
}

export default TeacherMarks;