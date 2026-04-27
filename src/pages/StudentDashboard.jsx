import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { auth, db } from "../firebase";
import {
  doc,
  getDoc,
  collection,
  query,
  where,
  onSnapshot,
  addDoc
} from "firebase/firestore";
import StudentLayout from "../components/StudentLayout";
import "../styles/StudentDashboard.css";

function StudentDashboard() {

  const [student, setStudent] = useState(null);
  const [session, setSession] = useState(null);
  const [enteredOtp, setEnteredOtp] = useState("");

  useEffect(() => {

    const user = auth.currentUser;
    if (!user) return;

    const loadStudent = async () => {

      const snap = await getDoc(doc(db, "users", user.uid));
      if (!snap.exists()) return;

      const data = snap.data();

      if (data.role !== "student") {
        alert("Not a student account");
        return;
      }

      setStudent(data);

      const q = query(
        collection(db, "attendanceSessions"),
        where("className", "==", data.className),
        where("isActive", "==", true)
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {

        if (snapshot.empty) {
          setSession(null);
        } else {
          const docData = snapshot.docs[0];
          setSession({ id: docData.id, ...docData.data() });
        }

      });

      return () => unsubscribe();
    };

    loadStudent();

  }, []);

  if (!student) return <StudentLayout>Loading...</StudentLayout>;

  const qrData = JSON.stringify({
    rollNo: student.rollNo,
    name: student.name,
    className: student.className
  });

  const submitOtp = async () => {

    if (!session) return;

    if (enteredOtp === session.otp) {

      await addDoc(collection(db, "attendanceRecords"), {
        studentName: student.name,
        rollNo: student.rollNo,
        className: student.className,
        sessionId: session.id,
        markedAt: new Date()
      });

      alert("Attendance Marked ✅");
      setEnteredOtp("");

    } else {
      alert("Wrong OTP ❌");
    }
  };

  return (
    <StudentLayout>

      <h2 className="page-title">Student Dashboard</h2>

      {!session && (
        <div className="no-session">
          No Active Session
        </div>
      )}

      {session && session.isActive && (
        <div className="session-card">

          {/* 🔥 TOP ROW */}
          <div className="top-row">

            {/* LEFT - STUDENT */}
            <div className="student-box">
              <h3>Student Info</h3>
              <p><b>Name:</b> {student.name}</p>
              <p><b>Roll No:</b> {student.rollNo}</p>
              <p><b>Class:</b> {student.className}</p>
            </div>

            {/* RIGHT - QR */}
            {(session.mode === "QR" || session.mode === "BOTH") && (
              <div className="qr-box">
                <h3>Your QR</h3>
                <QRCodeCanvas value={qrData} size={220} />
              </div>
            )}

          </div>

          {/* 🔥 OTP FULL WIDTH */}
          {(session.mode === "OTP" || session.mode === "BOTH") && (
            <div className="otp-box">
              <h3>Enter OTP</h3>

              <input
                type="text"
                placeholder="Enter OTP"
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
              />

              <button onClick={submitOtp}>
                Submit
              </button>
            </div>
          )}

        </div>
      )}

    </StudentLayout>
  );
}

export default StudentDashboard;