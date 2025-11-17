import { useState } from "react";
import "./UserProfileCard.css";
import profilePic from "../assets/profile.jpg";  

export default function UserProfileCard({ name, role }) {
  const [following, setFollowing] = useState(false);

  return (
    <div className="profile-card">
      <img src={profilePic} alt="profile" className="profile-img" />

      <h2>{name}</h2>
      <p>{role}</p>

      <button 
        className="follow-btn" 
        onClick={() => setFollowing(!following)}
      >
        {following ? "Following" : "Follow"}
      </button>
    </div>
  );
}
