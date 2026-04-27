import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  onSnapshot
} from "firebase/firestore";
import ParentLayout from "../components/ParentLayout";
import "../styles/ParentDashboard.css";

function ParentDashboard() {

  const [data, setData] = useState(null);
  const [latestNotification, setLatestNotification] = useState(null);

  useEffect(() => {

    const loadData = async () => {

      const user = auth.currentUser;
      if (!user) return;

      const q = query(
        collection(db, "users"),
        where("parentEmail", "==", user.email)
      );

      const snap = await getDocs(q);
      if (snap.empty) return;

      const student = snap.docs[0].data();

      // attendance
      const attQuery = query(
        collection(db, "attendance"),
        where("rollNo", "==", student.rollNo)
      );

      const attSnap = await getDocs(attQuery);
      const list = attSnap.docs.map(d => d.data());

      const total = list.length;
      const present = list.filter(a => a.status === "Present").length;
      const percent = total ? ((present / total) * 100).toFixed(1) : 0;

      setData({
        studentName: student.name,
        className: student.className,
        rollNo: student.rollNo,
        parentEmail: user.email,
        attendance: percent
      });

      // notifications
      const notifQuery = query(
        collection(db, "ptaNotifications"),
        where("className", "==", student.className)
      );

      onSnapshot(notifQuery, (snapshot) => {
        const list = snapshot.docs.map(doc => doc.data());
        if (list.length > 0) {
          setLatestNotification(list[list.length - 1]);
        }
      });

    };

    loadData();

  }, []);

  if (!data) return <ParentLayout>Loading...</ParentLayout>;

  return (
    <ParentLayout>

      <div className="parent-dashboard">

        <h2 className="dashboard-title">Dashboard</h2>

        <div className="dashboard-grid">

          {/* PROFILE */}
          <div className="card profile">
            <h3>{data.studentName}</h3>
            <p>Class: {data.className}</p>
            <p>Roll No: {data.rollNo}</p>
            <p>Email: {data.parentEmail}</p>
          </div>

          {/* ATTENDANCE */}
          <div className="card attendance">
            <p>Attendance</p>
            <h2>{data.attendance}%</h2>
          </div>

          {/* STATUS */}
          <div className="card status">
            <p>Status</p>
            <h2>
              {data.attendance >= 75 ? "Good" : "Low"}
            </h2>
          </div>

          {/* DATE */}
          <div className="card date">
            <p>Today</p>
            <h2>{new Date().toLocaleDateString()}</h2>
          </div>

          {/* NOTIFICATION */}
          <div className="card notification">
            <h4>Latest Notification</h4>
            {latestNotification ? (
              <p>{latestNotification.message}</p>
            ) : (
              <p>No Notifications</p>
            )}
          </div>

        </div>

      </div>

    </ParentLayout>
  );
}

export default ParentDashboard;