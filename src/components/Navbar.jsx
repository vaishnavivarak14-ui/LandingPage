import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ background: "black", padding: "10px" }}>
      <Link to="/" style={{ color: "white", marginRight: "10px" }}>Home</Link>
      <Link to="/about" style={{ color: "white", marginRight: "10px" }}>About</Link>
      <Link to="/services" style={{ color: "white", marginRight: "10px" }}>Services</Link>
      <Link to="/contact" style={{ color: "white" }}>Contact</Link>
    </nav>
  );
}