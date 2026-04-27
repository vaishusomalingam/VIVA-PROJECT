import { useEffect, useState } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import AdminLayout from "../components/AdminLayout";
import "../styles/CreateSubject.css";

function CreateSubject() {

  const [className, setClassName] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [teachers, setTeachers] = useState([]);
  const [teacherId, setTeacherId] = useState("");

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    const snapshot = await getDocs(collection(db, "users"));

    const list = snapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(user => user.role === "teacher");

    setTeachers(list);
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    if (!className || !subjectName || !teacherId) {
      alert("Fill all fields ❌");
      return;
    }

    try {
      await addDoc(collection(db, "subjects"), {
        className,
        subjectName,
        teacherId,
        createdAt: new Date()
      });

      alert("Subject Created ✅");

      setClassName("");
      setSubjectName("");
      setTeacherId("");

    } catch (error) {
      console.error(error);
      alert("Error ❌");
    }
  };

  return (
    <AdminLayout>

      <div className="subject-container">

        <div className="subject-card">

          <h2 className="form-title">Create Subject</h2>

          <form onSubmit={handleCreate}>

            <input
              type="text"
              placeholder="Class (Eg: 10A)"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Subject Name"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
            />

            <select
              value={teacherId}
              onChange={(e) => setTeacherId(e.target.value)}
            >
              <option value="">Assign Teacher</option>
              {teachers.map(t => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            <button type="submit">Create Subject</button>

          </form>

        </div>

      </div>

    </AdminLayout>
  );
}

export default CreateSubject;