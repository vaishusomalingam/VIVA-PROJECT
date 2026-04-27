import "../styles/StudentAttendance.css";
import StudentLayout from "../components/StudentLayout"; // ✅ IMPORT

function StudentAttendance() {

  const attendanceData = [
    { subject: "Maths", present: 18, total: 20 },
    { subject: "Physics", present: 15, total: 20 },
    { subject: "Chemistry", present: 19, total: 20 },
    { subject: "English", present: 17, total: 20 },
  ];

  const calculatePercentage = (present, total) => {
    return ((present / total) * 100).toFixed(1);
  };

  return (
    <StudentLayout> {/* ✅ WRAP */}

      <div className="attendance-container">
        <h2 className="page-title">My Attendance</h2>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Present</th>
                <th>Total</th>
                <th>Percentage</th>
              </tr>
            </thead>

            <tbody>
              {attendanceData.map((item, index) => (
                <tr key={index}>
                  <td>{item.subject}</td>
                  <td>{item.present}</td>
                  <td>{item.total}</td>
                  <td>
                    <span className="percentage">
                      {calculatePercentage(item.present, item.total)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>

    </StudentLayout>
  );
}

export default StudentAttendance;