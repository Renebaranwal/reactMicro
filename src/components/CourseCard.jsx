import React from "react";
import { Link } from "react-router-dom";
export default function CourseCard({ course }) {
  return (
    <div className="course-card card">
      <h3 className="course-title">{course.title}</h3>
      <div className="small">By: {course.creatorId}</div>
      <p className="small">{course.description}</p>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <Link className="btn" to={`/courses/${course.id}`}>
          Open
        </Link>
      </div>
    </div>
  );
}
