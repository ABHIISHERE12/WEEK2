import { useState } from "react";

function GithubSearch() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");

  const searchUser = async () => {
    if (!username) return;

    setError("");
    setUser(null);
    setRepos([]);

    try {
      // 1️⃣ Fetch user profile
      const userRes = await fetch(`https://api.github.com/users/${username}`);

      if (userRes.status === 404) {
        throw new Error("User not found");
      }

      const userData = await userRes.json();
      setUser(userData);

      // 2️⃣ Fetch latest 5 repos
      const repoRes = await fetch(
        `https://api.github.com/users/${username}/repos?sort=created&per_page=5`,
      );

      const repoData = await repoRes.json();
      setRepos(repoData);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>GitHub Search</h2>

      {/* Search Bar */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchUser()}
          style={{
            padding: "8px",
            width: "250px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={searchUser}
          style={{
            padding: "8px 16px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* User Profile */}
      {user && (
        <div
          style={{
            width: "400px",
            padding: "16px",
            borderRadius: "8px",
            backgroundColor: "#111827",
            color: "white",
            marginBottom: "20px",
          }}
        >
          <div style={{ display: "flex", gap: "16px" }}>
            <img
              src={user.avatar_url}
              alt="avatar"
              width="80"
              style={{ borderRadius: "50%" }}
            />

            <div>
              <h3>{user.login}</h3>
              <p>{user.bio || "No bio available"}</p>
              <p>
                Followers: {user.followers} · Following: {user.following} ·
                Repos: {user.public_repos}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Repositories */}
      {repos.length > 0 && (
        <div>
          <h3>Latest Repositories</h3>

          {repos.map((repo) => (
            <div
              key={repo.id}
              style={{
                width: "400px",
                padding: "10px",
                backgroundColor: "#1f2933",
                color: "white",
                borderRadius: "6px",
                marginBottom: "8px",
              }}
            >
              {repo.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GithubSearch;
