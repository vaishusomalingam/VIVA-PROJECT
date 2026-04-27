import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where
} from "firebase/firestore";
import { Html5QrcodeScanner } from "html5-qrcode";
import { QRCodeCanvas } from "qrcode.react";

function Attendance({ role, userId }) {

  const [mode, setMode] = useState("OTP");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [message, setMessage] = useState("");

  // 🔥 START SESSION (TEACHER)
  const startSession = async () => {

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);

    await addDoc(collection(db, "attendanceSessions"), {
      otp: newOtp,
      mode,
      isActive: true
    });

    setMessage("Session Started ✅");
  };

  // 🔥 SAVE ATTENDANCE
  const saveAttendance = async (studentId) => {

    await addDoc(collection(db, "attendance"), {
      rollNo: studentId,
      status: "Present",
      date: new Date().toDateString()
    });

    setMessage("Attendance Marked ✅");
  };

  // 🔥 VERIFY OTP (STUDENT)
  const verifyOtp = async () => {

    const q = query(
      collection(db, "attendanceSessions"),
      where("isActive", "==", true)
    );

    const snap = await getDocs(q);

    if (snap.empty) {
      setMessage("No Active Session ❌");
      return;
    }

    const session = snap.docs[0].data();

    if (otp === session.otp) {
      await saveAttendance(userId);
    } else {
      setMessage("Invalid OTP ❌");
    }
  };

  // 🔥 QR SCANNER (TEACHER)
  useEffect(() => {

    if (role === "teacher" && mode === "QR") {

      const scanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: 250 },
        false
      );

      scanner.render(
        async (decodedText) => {

          await saveAttendance(decodedText);
          scanner.clear();

        },
        () => {}
      );
    }

  }, [mode, role]);

  return (
    <div style={{ marginTop: "30px" }}>

      <h2>Attendance</h2>

      {/* 👨‍🏫 TEACHER */}
      {role === "teacher" && (
        <>
          <button onClick={() => setMode("OTP")}>OTP Mode</button>
          <button onClick={() => setMode("QR")}>QR Mode</button>

          <br /><br />

          <button onClick={startSession}>Start Session</button>

          {generatedOtp && <h3>OTP: {generatedOtp}</h3>}

          {mode === "QR" && <div id="reader" style={{ width: "300px" }}></div>}
        </>
      )}

      {/* 👨‍🎓 STUDENT */}
      {role === "student" && (
        <>
          <h3>Your QR</h3>
          <QRCodeCanvas value={userId} size={150} />

          <br /><br />

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <button onClick={verifyOtp}>Submit OTP</button>
        </>
      )}

      <p>{message}</p>

    </div>
  );
}

export default Attendance;