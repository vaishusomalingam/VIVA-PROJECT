import { useLocation } from "react-router-dom";
import Attendance from "./Attendance";
import AttendanceReport from "./AttendanceReport";
import StudentQR from "./StudentQR";

function Dashboard() {
  
  const location = useLocation();
  const rollNo = location.state?.rollNo;
  const role = location.state?.role;
  const name = location.state?.name;
  const userId = location.state?.userId;

  return (
    <div style={{ padding: "20px" }}>

      <h2>Welcome {name}</h2>
      <p>Role: {role}</p>

      {role === "teacher" && (
        <Attendance role={role} />
      )}

      {role === "student" && (
        <>
         
          <StudentQR rollNo={rollNo} />
          <Attendance role={role} userId={userId} />
          <AttendanceReport role={role} userId={userId} />
        </>
      )}

    </div>
  );
}

export default Dashboard;