import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  doc,
  getDoc
} from "firebase/firestore";
import StudentLayout from "../components/StudentLayout";
import "../styles/StudentAssignment.css";

function StudentAssignments() {

  const [student, setStudent] = useState(null);
  const [activities, setActivities] = useState([]);
  const [fileUrl, setFileUrl] = useState("");

  useEffect(() => {

    const loadData = async () => {

      const user = auth.currentUser;
      if (!user) return;

      const userSnap = await getDoc(doc(db, "users", user.uid));
      if (!userSnap.exists()) return;

      const studentData = userSnap.data();
      setStudent(studentData);

      // 🔥 Fetch class activities
      const q = query(
        collection(db, "activities"),
        where("className", "==", studentData.className)
      );

      const snap = await getDocs(q);

      const list = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setActivities(list);
    };

    loadData();

  }, []);

  const handleSubmit = async (activityId) => {

    if (!fileUrl) {
      alert("Paste assignment file link");
      return;
    }

   await addDoc(collection(db, "submissions"), {
  assignmentId:activityId,
  studentEmail: auth.currentUser.email,
  status: "Submitted",
  submittedAt: new Date()
});

    alert("Assignment Submitted ✅");
    setFileUrl("");
  };

  return (
    <StudentLayout>

  <div className="assignments-container">

    <h2 className="page-title">Assignments</h2>

    {activities.length === 0 ? (
      <div className="no-data">No Assignments Available</div>
    ) : (
      <div className="assignment-grid">

        {activities.map(activity => (
          <div key={activity.id} className="assignment-card">

            <div>
              <h4 className="assignment-title">{activity.title}</h4>

              <div className="assignment-details">
                <p>📘 {activity.subjectName}</p>
                <p>📝 Marks: {activity.totalMarks}</p>
              </div>

              <span className="status pending">
                Not Submitted
              </span>
            </div>

            <div>
              <input
                type="text"
                placeholder="Paste Google Drive link"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                className="assignment-input"
              />

              <button
                className="submit-btn"
                onClick={() => handleSubmit(activity.id)}
              >
                Submit Assignment
              </button>
            </div>

          </div>
        ))}

      </div>
    )}

  </div>

</StudentLayout>
  );
}

export default StudentAssignments;