import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";
import LearnLesson from "./pages/LearnLesson.jsx";
import Progress from "./pages/Progress.jsx";
import CreatorApply from "./pages/CreatorApply.jsx";
import CreatorDashboard from "./pages/CreatorDashboard.jsx";
import AdminReview from "./pages/AdminReview.jsx";

export default function App() {
  return (
    <div>
      <div className="app-container">
        <NavBar />
      </div>
      <Routes>
        <Route path="/" element={<Navigate to="/courses" replace />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/learn/:lessonId" element={<LearnLesson />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/creator/apply" element={<CreatorApply />} />
        <Route path="/creator/dashboard" element={<CreatorDashboard />} />
        <Route path="/admin/review/courses" element={<AdminReview />} />
      </Routes>
    </div>
  );
}
