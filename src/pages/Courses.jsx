import React, { useEffect, useState } from "react";
import { mockApi } from "../services/mockApi.js";
import CourseCard from "../components/CourseCard.jsx";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  useEffect(() => {
    mockApi.getPublishedCourses().then(setCourses);
  }, []);
  return (
    <div className="app-container">
      <h2>All Courses</h2>
      <div className="grid">
        {courses.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
      <div className="footer small">
        Only published courses are visible to learners.
      </div>
    </div>
  );
}
