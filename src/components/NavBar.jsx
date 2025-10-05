import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function NavBar() {
  const { user, loginAs } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="nav">
      <div className="links">
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/progress">My Progress</NavLink>
        <NavLink to="/creator/apply">Creator Apply</NavLink>
        <NavLink to="/creator/dashboard">Creator Dashboard</NavLink>
        <NavLink to="/admin/review/courses">Admin Review</NavLink>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div className="small">
          {user ? `${user.name} • ${user.role}` : "Not signed in"}
        </div>
        <select
          onChange={(e) => loginAs(e.target.value)}
          defaultValue="learner"
        >
          <option value="learner">Learner</option>
          <option value="creator">Creator</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </div>
  );
}
