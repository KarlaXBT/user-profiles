import { Link } from "react-router-dom";

function ProfileCard({ user }) {
  return (
    <Link to={"/user/" + user.name}>
      <div className="profile-card">
        <h2>{user.name}</h2>
        <p>{user.age}</p>
      </div>
    </Link>
  );
}

export default ProfileCard;
