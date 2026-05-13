import { useState } from "react";

export default function UserCard({ user }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="card-container" onClick={() => setIsExpanded(!isExpanded)}>
      <div className="card-header">
        <span className="user-name">{user.name}</span>
        <span className="toggle-icon">{isExpanded ? "−" : "+"}</span>
      </div>

      {isExpanded && (
        <div className="card-details">
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>Website: {user.website}</p>
          <p>Company: {user.company.name}</p>
        </div>
      )}
    </div>
  );
}