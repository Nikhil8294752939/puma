import "./Navbar.css";
import { FaSearch, FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";
import logo from "../../assets/logos/puma.jpg";

export default function Navbar() {
  return (
    <>
      {/* TOP STRIP */}
      <div className="top-strip">
        FREE RETURNS AND EXCHANGES.
      </div>

      {/* MAIN NAVBAR */}
      <nav className="navbar">
        {/* LEFT LOGO */}
        <div className="nav-left">
          <img
            src={logo}
            alt="Logo"
            className="logo"
          />
        </div>

        {/* CENTER MENU */}
        <ul className="nav-menu">
          <li>New</li>
          <li>Men</li>
          <li>Women</li>
          <li>Sports</li>
          <li>Motorsport</li>
          <li>Lifestyle</li>
          <li>Kids</li>
          <li>Sale</li>
        </ul>

        {/* RIGHT ACTIONS */}
        <div className="nav-right">
          <button className="search-btn">
            <FaSearch />
            <span>SEARCH</span>
          </button>

          <FaHeart className="icon" />

          <div className="cart-icon">
            <FaShoppingCart className="icon" />
            <span className="cart-badge">1</span>
          </div>

          <FaUser className="icon" />
        </div>
      </nav>
    </>
  );
}
