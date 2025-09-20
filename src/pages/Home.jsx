import userData from "../data/users.json";
import ProfileCard from "../components/ProfileCard";

function Home() {
  return (
    <div>
      <h2>User Cards</h2>
      <div className="container">
        {userData.map((u) => (
          <ProfileCard key={u.name} user={u} />
        ))}
      </div>
    </div>
  );
}

export default Home;
