import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  onSnapshot,
  addDoc
} from "firebase/firestore";
import ParentLayout from "../components/ParentLayout";
import "../styles/ParentNotifications.css";

function ParentNotifications() {

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {

    const load = async () => {

      const user = auth.currentUser;

      if (!user) return;

      try {

        // 🔍 Find student linked to parent
        const q = query(
          collection(db, "users"),
          where("parentEmail", "==", user.email)
        );

        const snap = await getDocs(q);

        if (snap.empty) return;

        const student = snap.docs[0].data();

        // 🔔 Fetch notifications based on class
        const notifQuery = query(
          collection(db, "ptaNotifications"),
          where("className", "==", student.className)
        );

        const unsubscribe = onSnapshot(notifQuery, (snapshot) => {

          const list = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));

          setNotifications(list);

        });

        return () => unsubscribe();

      } catch (error) {
        console.error("Error loading notifications:", error);
      }

    };

    load();

  }, []);

  // 📩 Send response
  const sendResponse = async (notificationId, response) => {

    try {

      await addDoc(collection(db, "ptaResponses"), {
        notificationId,
        parentEmail: auth.currentUser.email,
        response,
        createdAt: new Date()
      });

      alert("Response Sent ✅");

    } catch (error) {
      console.error(error);
      alert("Error sending response ❌");
    }
  };

  return (
    <ParentLayout>

     <div className="notifications-container">

  <h2 className="notifications-title">🔔 Notifications</h2>

  {notifications.length === 0 ? (
    <p className="no-data">No Notifications Available</p>
  ) : (
    <div className="notifications-grid">
      {notifications.map((n) => (
        <div key={n.id} className="notification-card">

          <div className="card-top">
            <span className="dot"></span>
            <p className="notification-message">{n.message}</p>
          </div>

          <div className="card-actions">
            <button
              className="btn yes"
              onClick={() => sendResponse(n.id, "YES")}
            >
              Yes
            </button>

            <button
              className="btn no"
              onClick={() => sendResponse(n.id, "NO")}
            >
              No
            </button>
          </div>

        </div>
      ))}
    </div>
  )}

</div>

    </ParentLayout>
  );
}

export default ParentNotifications;