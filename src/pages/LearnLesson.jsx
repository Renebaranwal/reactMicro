import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockApi } from "../services/mockApi.js";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function LearnLesson() {
  const { lessonId } = useParams();
  const [lesson, setLesson] = useState(null);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    setLoading(true);
    // find course containing lesson
    mockApi
      .getPublishedCourses()
      .then((courses) => {
        const foundCourse = courses.find((c) =>
          c.lessons.some((l) => l.id === lessonId)
        );
        if (foundCourse) {
          const l = foundCourse.lessons.find((x) => x.id === lessonId);
          setCourse(foundCourse);
          setLesson(l);
        }
      })
      .finally(() => setLoading(false));
  }, [lessonId]);

  async function markComplete() {
    if (!user) return alert("Please sign in");
    try {
      const result = await mockApi.completeLesson(user.id, lessonId);
      if (result.completed) {
        alert(
          "Congratulations — you completed the course! Certificate issued.\nSerial: " +
            result.certificate.serial
        );
        nav("/progress");
      } else {
        alert("Marked lesson complete — keep going!");
      }
    } catch (e) {
      alert(e.message);
    }
  }

  if (loading) return <div className="app-container">Loading...</div>;
  if (!lesson)
    return (
      <div className="app-container">
        Lesson not found or you may not be enrolled in this course.
      </div>
    );

  return (
    <div className="app-container">
      <div className="card">
        <h2>{lesson.title}</h2>
        <div className="small">Course: {course?.title}</div>
        <div style={{ marginTop: 12 }}>
          <p>{lesson.content}</p>
          <div style={{ marginTop: 16 }}>
            <button className="btn" onClick={markComplete}>
              Mark as Complete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
