import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import CreateClass from "./pages/CreateClass";

import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherSession from "./pages/TeacherSession";
import TeacherScan from "./pages/TeacherScan";
import MarkAttendance from "./pages/MarkAttendance";
import AttendanceReport from "./pages/AttendanceReport";

import StudentDashboard from "./pages/StudentDashboard";
import StudentAssignments from "./pages/StudentAssignments";
import CreateSubject from "./pages/CreateSubject";
import CreateActivity from "./pages/CreateActivity";

import ParentDashboard from "./pages/ParentDashboard";
import TeacherPTA from "./pages/TeacherPTA";
import TeacherResponses from "./pages/TeacherResponses";
import TeacherMarks from "./pages/TeacherMarks";
import StudentReport from "./pages/StudentReport";
import ParentReport from "./pages/ParentReport";
import ParentNotifications from "./pages/ParentNotifications";
import StudentAttendanceReport from "./pages/StudentAttendanceReport";
import ParentAttendanceReport from "./pages/ParentAttendanceReport";

function App() {
  return (
    <Router>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/manage-users" element={<ManageUsers />} />
        <Route path="/admin/create-class" element={<CreateClass />} />
        <Route path="/admin/create-subject" element={<CreateSubject />} />

        {/* Teacher */}
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/teacher/session" element={<TeacherSession />} />
        <Route path="/teacher/scan" element={<TeacherScan />} />
        <Route path="/teacher/manual" element={<MarkAttendance />} />
        <Route path="/teacher/report" element={<AttendanceReport />} />
        <Route path="/teacher/create-activity" element={<CreateActivity />} />

        {/* Student */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/assignments" element={<StudentAssignments />} />

        {/* parent */}
        <Route path="/parent" element={<ParentDashboard />} />
        <Route path="/teacher-pta" element={<TeacherPTA />} />
<Route path="/teacher-responses" element={<TeacherResponses />} />

<Route path="/teacher-marks" element={<TeacherMarks />} />
<Route path="/student-report" element={<StudentReport />} />
<Route path="/parent-report" element={<ParentReport />} />
<Route path="/parent-notifications" element={<ParentNotifications />} />
<Route path="/student-attendance" element={<StudentAttendanceReport />} />
<Route path="/parent-attendance" element={<ParentAttendanceReport />} />

      </Routes>
    </Router>
  );
}

export default App;