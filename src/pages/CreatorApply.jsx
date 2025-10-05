import React, { useState } from "react";
import { mockApi } from "../services/mockApi.js";

export default function CreatorApply() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [status, setStatus] = useState(null);

  async function submit(e) {
    e.preventDefault();
    try {
      const app = await mockApi.applyCreator({ name, email, bio });
      setStatus("submitted");
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <div className="app-container">
      <h2>Creator Application</h2>
      <div className="card">
        <form onSubmit={submit}>
          <div className="form-row">
            <input
              required
              className="input"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-row">
            <input
              required
              className="input"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-row">
            <textarea
              required
              rows={4}
              className="input"
              placeholder="Short bio / why you want to teach"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn" type="submit">
              Apply
            </button>
          </div>
        </form>
        {status === "submitted" && (
          <div style={{ marginTop: 8 }} className="small">
            Application submitted — wait for admin approval (use Admin Review
            page).
          </div>
        )}
      </div>
    </div>
  );
}
