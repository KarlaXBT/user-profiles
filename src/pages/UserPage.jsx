import userData from "../data/users.json";
import { Link, useParams } from "react-router-dom";

function UserPage() {
  const { username } = useParams();

  const user = userData.find((u) => u.name === username);

  if (!user) {
    return (
      <div>
        <h2>User not found</h2>
        <Link to="/">
          <button>Back</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="user-page">
      <h2>{user.name}'s profile</h2>
      <p>Age: {user.age}</p>
      <p>Hobby: {user.hobby}</p>
      <p>Email: {user.email}</p>
      <p>City: {user.city}</p>
      <Link to="/">
        <button>Back</button>
      </Link>
    </div>
  );
}

export default UserPage;
