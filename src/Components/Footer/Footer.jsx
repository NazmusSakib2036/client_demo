import './Footer.css';
import footer_logo from '../../Assets/logo_big.png';
import { FaInstagram, FaPinterestP, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section footer-about">
          <div className="footer-logo" onClick={scrollToTop}>
            <img src={footer_logo} alt="Shopper Logo" />
            <p>SHOPPER</p>
          </div>
          <p className="footer-tagline">
            Your destination for the latest trends and styles. Shop with confidence.
          </p>
        </div>

        <div className="footer-section">
          <h4>Company</h4>
          <ul className="footer-links">
            <li><a href="#company" onClick={scrollToTop}>About Us</a></li>
            <li><a href="#products" onClick={scrollToTop}>Products</a></li>
            <li><a href="#offices" onClick={scrollToTop}>Offices</a></li>
            <li><a href="#contact" onClick={scrollToTop}>Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Customer Service</h4>
          <ul className="footer-links">
            <li><a href="#faq" onClick={scrollToTop}>FAQ</a></li>
            <li><a href="#returns" onClick={scrollToTop}>Returns</a></li>
            <li><a href="#shipping" onClick={scrollToTop}>Shipping</a></li>
            <li><a href="#privacy" onClick={scrollToTop}>Privacy Policy</a></li>
          </ul>
        </div>
        
        <div className="footer-section footer-contact">
          <h4>Follow Us</h4>
          <div className="footer-social-icons">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="icon-container">
              <FaInstagram style={{color: "#ff002fff"}} />
            </a>
            <a href="https://www.pinterest.com" target="_blank" rel="noopener noreferrer" className="icon-container">
              <FaPinterestP style={{color: "red"}} />
            </a>
            <a href="https://www.whatsapp.com" target="_blank" rel="noopener noreferrer" className="icon-container">
              <FaWhatsapp style={{color: "#25d366"}} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <hr />
        <p className="footer-copyright">
          &copy; {currentYear} Shopper. All rights reserved. Design & Develop By <a style={{color: "red", fontWeight: "bold"}} href="https://fabtechit.com" target='_blank'>FabTech.IT</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;