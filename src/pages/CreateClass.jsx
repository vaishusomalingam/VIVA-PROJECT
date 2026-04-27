import { useState, useEffect } from "react";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import AdminLayout from "../components/AdminLayout";
import "../styles/CreateClass.css";

function CreateClass() {

  const [className, setClassName] = useState("");
  const [section, setSection] = useState("A");
  const [teacher, setTeacher] = useState("");
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    fetchClasses();
    fetchTeachers();
  }, []);

  const fetchClasses = async () => {
    const snapshot = await getDocs(collection(db, "classes"));
    const list = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setClasses(list);
  };

  const fetchTeachers = async () => {
    const snapshot = await getDocs(collection(db, "users"));
    const list = snapshot.docs
      .map(doc => doc.data())
      .filter(user => user.role === "teacher");
    setTeachers(list);
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    if (!className) return;

    await addDoc(collection(db, "classes"), {
      className,
      section,
      teacher,
      createdAt: new Date()
    });

    setClassName("");
    setSection("A");
    setTeacher("");
    fetchClasses();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "classes", id));
    fetchClasses();
  };

  return (
    <AdminLayout>

      <h1 className="page-title">Create Class</h1>

      <div className="class-form-card">
        <form onSubmit={handleCreate}>

          <input
            type="text"
            placeholder="Enter Class (Eg: 10)"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          />

          <select value={section} onChange={(e) => setSection(e.target.value)}>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
            <option value="D">Section D</option>
            <option value="E">Section E</option>
          </select>

          <select value={teacher} onChange={(e) => setTeacher(e.target.value)}>
            <option value="">Assign Teacher</option>
            {teachers.map((t, index) => (
              <option key={index} value={t.name}>
                {t.name}
              </option>
            ))}
          </select>

          <button type="submit">Create Class</button>

        </form>
      </div>

      <div className="class-grid">

        {classes.map(cls => (
          <div className="class-card" key={cls.id}>
            <h3>{cls.className}{cls.section}</h3>
            <p>Class Teacher: {cls.teacher || "Not Assigned"}</p>
            <button onClick={() => handleDelete(cls.id)}>
              Delete
            </button>
          </div>
        ))}

      </div>

    </AdminLayout>
  );
}

export default CreateClass;