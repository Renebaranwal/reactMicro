import React, { useEffect, useState } from "react";
import { mockApi } from "../services/mockApi.js";
import { AdminRoute } from "../routes/ProtectedRoute.jsx";

export default function AdminReviewPage() {
  return (
    <AdminRoute>
      <AdminInner />
    </AdminRoute>
  );
}

function AdminInner() {
  const [apps, setApps] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    load();
  }, []);
  function load() {
    mockApi.getCreatorApplications().then(setApps);
    mockApi.getCoursesForReview().then(setCourses);
  }

  async function approveApp(id) {
    await mockApi.adminApproveApplication(id);
    load();
    alert("Application approved. Creator user created.");
  }

  async function approveCourse(id) {
    await mockApi.adminApproveCourse(id);
    load();
    alert("Course published.");
  }

  return (
    <div className="app-container">
      <h2>Admin Review</h2>
      <div className="card">
        <h3>Creator Applications</h3>
        {apps.length === 0 && <div className="small">No applications.</div>}
        {apps.map((a) => (
          <div key={a.id} style={{ marginBottom: 8 }} className="card">
            <div style={{ fontWeight: 700 }}>
              {a.name} ({a.email})
            </div>
            <div className="small">{a.bio}</div>
            <div style={{ marginTop: 8 }}>
              <button className="btn" onClick={() => approveApp(a.id)}>
                Approve
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12 }} className="card">
        <h3>Course Reviews</h3>
        {courses.length === 0 && (
          <div className="small">No courses waiting review.</div>
        )}
        {courses.map((c) => (
          <div key={c.id} style={{ marginBottom: 8 }} className="card">
            <div style={{ fontWeight: 700 }}>{c.title}</div>
            <div className="small">By: {c.creatorId}</div>
            <div style={{ marginTop: 8 }}>
              <button className="btn" onClick={() => approveCourse(c.id)}>
                Publish Course
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
