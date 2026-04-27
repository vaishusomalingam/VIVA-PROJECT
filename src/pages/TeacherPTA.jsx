import { useEffect, useState } from "react";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import TeacherLayout from "../components/TeacherLayout";
import "../styles/TeacherPTA.css";

function TeacherPTA() {

  const [className, setClassName] = useState("");
  const [message, setMessage] = useState("");
  const [responses, setResponses] = useState([]);

  // 🔥 LIVE RESPONSES
  useEffect(() => {

    const unsub = onSnapshot(collection(db, "ptaResponses"), (snapshot) => {

      const list = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setResponses(list);
    });

    return () => unsub();

  }, []);

  // 🔥 SEND PTA
  const sendPTA = async () => {

    if (!className || !message) {
      alert("Fill all fields ❌");
      return;
    }

    await addDoc(collection(db, "ptaNotifications"), {
      className,
      message,
      createdAt: new Date()
    });

    alert("PTA Sent ✅");
    setMessage("");
  };

  return (
    <TeacherLayout>

      <div className="pta-page">

        {/* 🔥 LEFT SIDE - SEND */}
        <div className="pta-left">

          <h2>Send PTA</h2>

          <select
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          >
            <option value="">Select Class</option>
            <option value="10A">10A</option>
            <option value="10B">10B</option>
          </select>

          <textarea
            placeholder="Enter message for parents..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button onClick={sendPTA}>
            Send Notification
          </button>

        </div>

        {/* 🔥 RIGHT SIDE - RESPONSES */}
        <div className="pta-right">

          <h2>Parent Responses</h2>

          {responses.length === 0 ? (
            <p className="empty">No Responses Yet</p>
          ) : (
            responses.map((r) => (
              <div key={r.id} className="response-card">

                <p className="email">{r.parentEmail}</p>
                <p className="msg">{r.response}</p>

              </div>
            ))
          )}

        </div>

      </div>

    </TeacherLayout>
  );
}

export default TeacherPTA;