import "./navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
      return(
        <nav className="navbar">
            <span>Icecream</span>
            <Link to="/" className="nav-link">Home🏠</Link>{""}
            <Link to="/about" className="nav-link">About Us👤</Link>{" "}
            <Link to="/contact" className="nav-link">Contact Us📞</Link>
        </nav>
      );
}
export default Navbar;