import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth() || {};
  const navigate = useNavigate();

  function handleLogout() {
    logout?.();
    navigate("/");
  }

  return (
    <nav className="navbar">
      <Link to="/">DevBlog</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/create">Create</Link>
        {user ? (
          <>
            <span>Hi, {user.name}</span>
            <button onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
