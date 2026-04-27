import { useState, useEffect } from "react";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";

function Activities({ role, userId }) {
  const [activityName, setActivityName] = useState("");
  const [score, setScore] = useState("");
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [totalScore, setTotalScore] = useState(0);

  useEffect(() => {
    fetchStudents();
    if (role === "student") {
      calculateScore();
    }
  }, []);

  const fetchStudents = async () => {
    const snapshot = await getDocs(collection(db, "users"));
    const studentList = snapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(user => user.role === "student");

    setStudents(studentList);
  };

  const addActivity = async () => {
    if (!activityName || !score || !selectedStudent) {
      alert("Fill all fields ❌");
      return;
    }

    await addDoc(collection(db, "activities"), {
      activityName,
      score: Number(score),
      studentId: selectedStudent,
      createdAt: new Date()
    });

    alert("Activity Added ✅");
    setActivityName("");
    setScore("");
  };

  const calculateScore = async () => {
    const q = query(
      collection(db, "activities"),
      where("studentId", "==", userId)
    );

    const snapshot = await getDocs(q);

    const total = snapshot.docs
      .map(doc => doc.data().score)
      .reduce((a, b) => a + b, 0);

    setTotalScore(total);
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Activity Management</h2>

      {/* Teacher Panel */}
      {role === "teacher" && (
        <div>
          <input
            type="text"
            placeholder="Activity Name"
            value={activityName}
            onChange={(e) => setActivityName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Score"
            value={score}
            onChange={(e) => setScore(e.target.value)}
          />

          <select onChange={(e) => setSelectedStudent(e.target.value)}>
            <option value="">Select Student</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name}
              </option>
            ))}
          </select>

          <button onClick={addActivity}>Add Activity</button>
        </div>
      )}

      {/* Student Panel */}
      {role === "student" && (
        <div>
          <h3>Total Activity Score: {totalScore}</h3>
        </div>
      )}
    </div>
  );
}

export default Activities;