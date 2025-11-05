import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "1rem",
        background: "#f9f9f9",
        padding: "1rem",
        borderBottom: "1px solid #ccc",
      }}
    >
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/marketplace">Marketplace</Link>
      <Link to="/requests">Requests</Link>
      <Link to="/login">Login</Link>
      <Link to="/signup">Signup</Link>
    </nav>
  );
}
