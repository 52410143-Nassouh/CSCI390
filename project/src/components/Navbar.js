import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <Link to="/">Home</Link>
      <Link to="/places">Places</Link>
      <Link to="/packages">Packages</Link>
      <Link to="/contact">Contact</Link>
    </div>
  );
}

export default Navbar;
