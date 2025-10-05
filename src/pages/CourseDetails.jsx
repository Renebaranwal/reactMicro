import React, { useEffect, useState } from "react";
import LessonItem from "../components/LessonItem.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    setLoading(true);
    mockApi
      .getCourseById(id)
      .then((c) => {
        setCourse(c);
        if (user)
          mockApi.getEnrollment(user.id, c.id).then((e) => setEnrolled(!!e));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id, user]);

  async function handleEnroll() {
    if (!user) return alert("Please sign in");
    await mockApi.enrollCourse(user.id, course.id);
    setEnrolled(true);
    alert("Enrolled! You can now start lessons.");
  }

  function openLesson(lessonId) {
    nav(`/learn/${lessonId}`);
  }

  if (loading) return <div className="app-container">Loading...</div>;
  if (!course) return <div className="app-container">Course not found</div>;

  return (
    <div className="app-container">
      <div className="card">
        <h2>{course.title}</h2>
        <div className="small">
          By: {course.creatorId} • {course.lessons.length} lessons
        </div>
        <p>{course.description}</p>
        {!enrolled ? (
          <button className="btn" onClick={handleEnroll}>
            Enroll
          </button>
        ) : (
          <button className="btn ghost" onClick={() => nav("/progress")}>
            View Progress
          </button>
        )}
      </div>

      <div style={{ marginTop: 12 }} className="card">
        <h3>Lessons</h3>
        <ul className="lesson-list">
          {course.lessons
            .sort((a, b) => a.order - b.order)
            .map((l) => (
              <li key={l.id}>
                <LessonItem lesson={l} onPlay={openLesson} completed={false} />
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
