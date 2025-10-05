import React from "react";
export default function LessonItem({ lesson, onPlay, completed }) {
  return (
    <div className="lesson-item">
      <div>
        <div style={{ fontWeight: 600 }}>
          {lesson.order}. {lesson.title}
        </div>
        <div className="small">
          {lesson.transcript ? lesson.transcript.slice(0, 80) + "..." : ""}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 8,
        }}
      >
        <button className="btn ghost" onClick={() => onPlay(lesson.id)}>
          Open
        </button>
        <div className="small">{completed ? "Completed" : "Pending"}</div>
      </div>
    </div>
  );
}
