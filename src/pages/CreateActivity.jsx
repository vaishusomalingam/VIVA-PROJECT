import { useEffect, useState } from "react";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "../firebase";
import TeacherLayout from "../components/TeacherLayout";

function CreateActivity() {

  const [subjects, setSubjects] = useState([]);
  const [subjectName, setSubjectName] = useState("");
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Assignment");
  const [totalMarks, setTotalMarks] = useState("");

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    const q = query(
      collection(db, "subjects"),
      where("teacherId", "==", auth.currentUser.uid)
    );

    const snapshot = await getDocs(q);
    const list = snapshot.docs.map(doc => doc.data());

    setSubjects(list);
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    const subject = subjects.find(s => s.subjectName === subjectName);

    await addDoc(collection(db, "activities"), {
      className: subject.className,
      subjectName,
      title,
      type,
      totalMarks,
      teacherId: auth.currentUser.uid,
      createdAt: new Date()
    });

    alert("Activity Created ✅");
    setTitle("");
    setTotalMarks("");
  };

  return (
    <TeacherLayout>
      <h2>Create Activity</h2>

      <form onSubmit={handleCreate}>

        <select
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
          required
        >
          <option value="">Select Subject</option>
          {subjects.map((s, index) => (
            <option key={index} value={s.subjectName}>
              {s.subjectName} ({s.className})
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Activity Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="Assignment">Assignment</option>
          <option value="Test">Test</option>
          <option value="Project">Project</option>
        </select>

        <input
          type="number"
          placeholder="Total Marks"
          value={totalMarks}
          onChange={(e) => setTotalMarks(e.target.value)}
          required
        />

        <button type="submit">Create</button>

      </form>
    </TeacherLayout>
  );
}

export default CreateActivity;