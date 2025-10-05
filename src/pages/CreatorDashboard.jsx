import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { mockApi } from "../services/mockApi.js";

export default function CreatorDashboard() {
  const { user } = useAuth();
  const [myCourses, setMyCourses] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [lessons, setLessons] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!user) return;
    // load creator's courses
    (async () => {
      const all = await mockApi.getPublishedCourses(); // includes published; we'll load all from local db indirectly
      // simple approach: load db directly via getCoursesForReview + published + filter by creator
      const review = await mockApi.getCoursesForReview();
      const allCourses = [...all, ...review];
      setMyCourses(allCourses.filter((c) => c.creatorId === user.id));
    })();
  }, [user, msg]);

  function addLesson() {
    setLessons((prev) => [
      ...prev,
      { title: "", content: "", order: prev.length + 1 },
    ]);
  }
  function updateLesson(i, key, val) {
    setLessons((prev) =>
      prev.map((it, idx) => (idx === i ? { ...it, [key]: val } : it))
    );
  }

  async function submitCourse() {
    setMsg("");
    try {
      // validate unique orders
      const orders = lessons.map((l) => +l.order);
      const unique = new Set(orders);
      if (unique.size !== orders.length)
        return setMsg("Lesson orders must be unique");
      await mockApi.createCourse(user.id, { title, description, lessons });
      setMsg("Course submitted for review. Admin will publish when approved.");
      setTitle("");
      setDescription("");
      setLessons([]);
    } catch (e) {
      setMsg(e.message);
    }
  }

  return (
    <div className="app-container">
      <h2>Creator Dashboard</h2>
      {!user && <div>Please sign in</div>}
      <div className="card">
        <h3>Create Course</h3>
        <div className="form-row">
          <input
            className="input"
            placeholder="Course title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-row">
          <textarea
            className="input"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div style={{ marginTop: 8 }}>
          <h4>Lessons (order must be unique)</h4>
          {lessons.map((l, i) => (
            <div key={i} style={{ marginBottom: 8 }}>
              <div className="form-row">
                <input
                  className="input"
                  placeholder="Title"
                  value={l.title}
                  onChange={(e) => updateLesson(i, "title", e.target.value)}
                />
                <input
                  className="input"
                  placeholder="Order (number)"
                  value={l.order}
                  onChange={(e) => updateLesson(i, "order", e.target.value)}
                />
              </div>
              <div className="form-row">
                <textarea
                  rows={3}
                  className="input"
                  placeholder="Content"
                  value={l.content}
                  onChange={(e) => updateLesson(i, "content", e.target.value)}
                />
              </div>
            </div>
          ))}
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn ghost" onClick={addLesson} type="button">
              Add Lesson
            </button>
            <button className="btn" onClick={submitCourse} type="button">
              Submit Course for Review
            </button>
          </div>
          {msg && (
            <div style={{ marginTop: 8 }} className="small">
              {msg}
            </div>
          )}
        </div>
      </div>

      <div style={{ marginTop: 12 }} className="card">
        <h3>My Courses</h3>
        {myCourses.length === 0 && <div className="small">No courses yet.</div>}
        <div className="grid" style={{ marginTop: 8 }}>
          {myCourses.map((c) => (
            <div key={c.id} className="card">
              <div style={{ fontWeight: 700 }}>{c.title}</div>
              <div className="small">Status: {c.status}</div>
              <div style={{ marginTop: 8 }}>
                <a className="btn" href={`/courses/${c.id}`}>
                  Open
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
