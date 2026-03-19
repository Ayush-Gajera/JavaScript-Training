import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../Components/auth/AuthContext";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navStyle = {
    display: "flex",
    gap: "2px",
    padding: "1rem",
  };

  return (
    <nav style={navStyle}>
      <NavLink to="/" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>
        Home
      </NavLink>
      <NavLink to="/about" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>
        About
      </NavLink>

      {isAuthenticated && (
        <>
          <NavLink to="/dashboard" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>
            Dashboard
          </NavLink>
          <NavLink to="/profile" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>
            Profile
          </NavLink>
        </>
      )}

      {user?.role === "admin" && (
        <NavLink to="/admin" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>
          Admin
        </NavLink>
      )}

      {!isAuthenticated ? (
        <NavLink to="/login" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal", marginLeft: "auto" })}>
          Login
        </NavLink>
      ) : (
        <button onClick={handleLogout} style={{cursor: "pointer" }}>
          Logout ({user?.name})
        </button>
      )}
    </nav>
  );
}
