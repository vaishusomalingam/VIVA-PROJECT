import { useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc
} from "firebase/firestore";
import { db, auth } from "../firebase";
import TeacherLayout from "../components/TeacherLayout";
import "../styles/TeacherSession.css";

function TeacherSession() {

  const [className, setClassName] = useState("");
  const [mode, setMode] = useState("QR");
  const [otp, setOtp] = useState("");

  const generateOTP = () => {
    return Math.floor(1000 + Math.random() * 9000).toString();
  };

  const startSession = async () => {

    if (!className) return alert("Select Class");

    try {

      // 🔥 deactivate old sessions
      const oldSessions = await getDocs(collection(db, "attendanceSessions"));

      oldSessions.forEach(async (docSnap) => {
        await updateDoc(docSnap.ref, { isActive: false });
      });

      let generatedOtp = null;

      if (mode === "OTP" || mode === "BOTH") {
        generatedOtp = generateOTP();
        setOtp(generatedOtp);
      } else {
        setOtp("");
      }

      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 2);

      await addDoc(collection(db, "attendanceSessions"), {
        className: className.trim(),
        teacherId: auth.currentUser.uid,
        mode: mode.toUpperCase(),
        otp: generatedOtp,
        isActive: true,
        createdAt: new Date(),
        expiresAt
      });

      alert("Session Started ✅");

    } catch (error) {
      console.error(error);
      alert("Error ❌");
    }
  };

  return (
    <TeacherLayout>

      <div className="session-container">

        <div className="session-card">

          <h2 className="session-title">Start Attendance Session</h2>

          <div className="form-group">
            <label>Class</label>
            <select
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            >
              <option value="">Select Class</option>
              <option value="10A">10A</option>
              <option value="10B">10B</option>
            </select>
          </div>

          <div className="form-group">
            <label>Mode</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              <option value="QR">QR Only</option>
              <option value="OTP">OTP Only</option>
              <option value="BOTH">QR + OTP</option>
            </select>
          </div>

          <button className="start-btn" onClick={startSession}>
            Start Session
          </button>

          {/* OTP DISPLAY */}
          {otp && (
            <div className="otp-box">
              <p>Session OTP</p>
              <h1>{otp}</h1>
            </div>
          )}

        </div>

      </div>

    </TeacherLayout>
  );
}

export default TeacherSession;