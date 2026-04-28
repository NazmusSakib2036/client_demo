import "./navbar.css";
import logo from "../../Assets/logo.png";
import { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import { FaUser, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const { getTotalCartItems } = useContext(ShopContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const dropdown_toggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Close the menu automatically when the user scrolls
  useEffect(() => {
    const handleScroll = () => {
      if (isMenuOpen) {
        closeMenu();
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup the event listener when the component unmounts
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMenuOpen]); // Dependency array ensures the effect runs when isMenuOpen changes

  return (
    <div className="navbar">
      <div className="nav-logo">
        <Link to="/" onClick={closeMenu}>
          <img src={logo} alt="Shopper Logo" />
          <p>SHOPPER</p>
        </Link>
      </div>

      <div className="nav-toggle" onClick={dropdown_toggle}>
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={`nav-menu ${isMenuOpen ? "nav-menu-visible" : ""}`}>
        <li
          onClick={() => {
            setMenu("shop");
            closeMenu();
          }}
        >
          <Link to="/">Shop</Link>
          {menu === "shop" ? <hr /> : null}
        </li>
        <li
          onClick={() => {
            setMenu("mens");
            closeMenu();
          }}
        >
          <Link to="/mens">Men</Link>
          {menu === "mens" ? <hr /> : null}
        </li>
        <li
          onClick={() => {
            setMenu("womens");
            closeMenu();
          }}
        >
          <Link to="/womens">Women</Link>
          {menu === "womens" ? <hr /> : null}
        </li>
        <li
          onClick={() => {
            setMenu("kids");
            closeMenu();
          }}
        >
          <Link to="/kids">Kids</Link>
          {menu === "kids" ? <hr /> : null}
        </li>
        <li className="nav-mobile-actions">
          <Link to="/login" onClick={closeMenu}>
            <FaUser className="nav-icon" />
          </Link>
          <Link to="/cart" onClick={closeMenu}>
            <FaShoppingCart className="nav-icon" />
          </Link>
          <div className="nav-cart-count">{getTotalCartItems()}</div>
        </li>
      </ul>
      <div className="nav-actions">
        <Link to="/login">
          <FaUser className="nav-icon" />
        </Link>
        <Link to="/cart" onClick={closeMenu}>
          {menu === "welcome" ? <hr /> : null}
          <FaShoppingCart className="nav-icon" />
        </Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  );
};

export default Navbar;