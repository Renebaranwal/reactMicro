import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { mockApi } from "../services/mockApi.js";

export default function Progress() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    if (!user) return;
    mockApi.getUserEnrollments(user.id).then(async (enrs) => {
      // enrich with course info
      const detailed = await Promise.all(
        enrs.map(async (e) => {
          const course = await mockApi.getCourseById(e.courseId);
          const percent = Math.round(
            (e.completedLessons.length / course.lessons.length) * 100
          );
          return { ...e, course, percent };
        })
      );
      setEnrollments(detailed);
    });
    mockApi.getUserCertificates(user.id).then(setCerts);
  }, [user]);

  if (!user) return <div className="app-container">Please sign in</div>;

  return (
    <div className="app-container">
      <h2>My Progress</h2>
      {enrollments.length === 0 && (
        <div className="card">You are not enrolled in any course yet.</div>
      )}
      <div style={{ marginTop: 12 }} className="grid">
        {enrollments.map((e) => (
          <div key={e.id} className="card">
            <h3>{e.course.title}</h3>
            <div className="small">
              Completed: {e.completedLessons.length}/{e.course.lessons.length}
            </div>
            <div style={{ marginTop: 8 }} className="progress-bar">
              <div className="fill" style={{ width: `${e.percent}%` }}></div>
            </div>
            <div style={{ marginTop: 8 }}>
              <a className="btn" href={`/courses/${e.course.id}`}>
                Open Course
              </a>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 18 }}>
        <h3>Certificates</h3>
        {certs.length === 0 && (
          <div className="card small">No certificates yet.</div>
        )}
        <div className="grid" style={{ marginTop: 8 }}>
          {certs.map((c) => (
            <div key={c.id} className="card">
              <div style={{ fontWeight: 700 }}>{c.serial}</div>
              <div className="small">
                Issued: {new Date(c.issuedAt).toLocaleString()}
              </div>
              <div style={{ marginTop: 8 }}>
                <a className="btn ghost" href="#">
                  Download (mock)
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
