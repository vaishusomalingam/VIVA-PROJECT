import { useEffect, useRef, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc
} from "firebase/firestore";
import { db } from "../firebase";
import TeacherLayout from "../components/TeacherLayout";
import "../styles/TeacherScan.css";

function TeacherScan() {

  const scannerRef = useRef(null);
  const [status, setStatus] = useState("Ready to scan");

  useEffect(() => {

    scannerRef.current = new Html5QrcodeScanner(
      "reader",
      { fps: 10, qrbox: 250 },
      false
    );

    scannerRef.current.render(
      async (decodedText) => {

        try {

          scannerRef.current.clear();
          setStatus("Processing...");

          const data = JSON.parse(decodedText);

          if (!data.rollNo) {
            setStatus("Invalid QR ❌");
            return;
          }

          const sessionQuery = query(
            collection(db, "attendanceSessions"),
            where("isActive", "==", true)
          );

          const snap = await getDocs(sessionQuery);

          if (snap.empty) {
            setStatus("No Active Session ❌");
            return;
          }

          const sessionDoc = snap.docs[0];
          const session = sessionDoc.data();

          // expiry check
          if (new Date() > session.expiresAt.toDate()) {
            setStatus("Session Expired ❌");
            return;
          }

          // class check
          if (data.className !== session.className) {
            setStatus("Wrong Class ❌");
            return;
          }

          // OTP check
          if (session.mode === "OTP" || session.mode === "BOTH") {
            const enteredOtp = prompt("Enter OTP");

            if (enteredOtp !== session.otp) {
              setStatus("Wrong OTP ❌");
              return;
            }
          }

          // duplicate check
          const checkQuery = query(
            collection(db, "attendance"),
            where("rollNo", "==", data.rollNo),
            where("sessionId", "==", sessionDoc.id)
          );

          const checkSnap = await getDocs(checkQuery);

          if (!checkSnap.empty) {
            setStatus("Already Marked ⚠");
            return;
          }

          await addDoc(collection(db, "attendance"), {
            rollNo: data.rollNo,
            studentName: data.name,
            className: session.className,
            sessionId: sessionDoc.id,
            date: new Date().toDateString(),
            status: "Present"
          });

          setStatus("Attendance Marked ✅");

          setTimeout(() => {
            window.location.reload();
          }, 1200);

        } catch {
          setStatus("Invalid QR ❌");
        }

      }
    );

    return () => scannerRef.current?.clear();

  }, []);

  return (
    <TeacherLayout>

      <div className="scan-page">

        {/* TITLE */}
        <h2 className="scan-title">QR Attendance Scanner</h2>

        {/* SCANNER CARD */}
        <div className="scan-card">

          <div id="reader"></div>

          {/* STATUS */}
          <p className="scan-status">{status}</p>

        </div>

      </div>

    </TeacherLayout>
  );
}

export default TeacherScan;