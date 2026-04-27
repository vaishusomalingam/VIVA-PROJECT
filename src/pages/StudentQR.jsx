import QRCode from "react-qr-code";

function StudentQR({ rollNo, name, className }) {

  const qrData = JSON.stringify({
    rollNo: rollNo,
    name: name,
    className: className,
    type: "attendance"
  });

  return (
    <div style={{ marginTop: "30px", textAlign: "center" }}>
      <h2>Your Attendance QR</h2>

      {rollNo ? (
        <QRCode value={qrData} size={220} />
      ) : (
        <p>No QR Available</p>
      )}

      <p style={{ marginTop: "10px", fontSize: "14px" }}>
        Show this QR to teacher
      </p>
    </div>
  );
}

export default StudentQR;