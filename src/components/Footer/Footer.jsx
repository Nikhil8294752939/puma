import "./Footer.css";
import {
  FaYoutube,
  FaXTwitter,
  FaPinterest,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="footer">
      {/* TOP GRID */}
      <div className="footer-top">
        {/* SUPPORT */}
        <div className="footer-col">
          <h4>SUPPORT</h4>
          <ul>
            <li>Contact us</li>
            <li>Promotions & Sale</li>
            <li>Track Order</li>
            <li>Shoe Care</li>
            <li>Tech Glossary</li>
            <li>Initiate Return / Exchange</li>
            <li>Sneakers</li>
            <li>Nitro</li>
            <li>Hyrox</li>
            <li>Cookie Settings</li>
          </ul>
        </div>

        {/* HELP */}
        <div className="footer-col">
          <h4>&nbsp;</h4>
          <ul>
            <li>FAQs</li>
            <li>My Account</li>
            <li>Exchange & Return Policy</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Shoes</li>
            <li>Running Shoes</li>
            <li>Sneakers for Women</li>
            <li>Sitemap</li>
          </ul>
        </div>

        {/* ABOUT */}
        <div className="footer-col">
          <h4>ABOUT</h4>
          <ul>
            <li>Company</li>
            <li>What is HYROX?</li>
            <li>PUMA GO WILD</li>
            <li>Corporate News</li>
            <li>Press Center</li>
            <li>Investors</li>
            <li>Sustainability</li>
            <li>Careers</li>
            <li>Store Locator</li>
            <li>PUMA Articles</li>
          </ul>
        </div>

        {/* SOCIAL + APPS */}
        <div className="footer-col footer-right">
          <h4>STAY UP TO DATE</h4>

          <div className="footer-socials">
            <FaYoutube />
            <FaXTwitter />
            <FaPinterest />
            <FaInstagram />
            <FaFacebookF />
          </div>

          <h4 className="explore-title">EXPLORE</h4>

          <div className="footer-apps">
            <div className="app-box">APP</div>
            <div className="app-box">TRAC</div>
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="footer-divider" />

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        {/* PAYMENTS */}
        <div className="footer-payments">
          <img src="/images/payments/visa.png" alt="Visa" />
          <img src="/images/payments/amex.webp" alt="Mastercard" />
          <img src="/images/payments/mastercard.png" alt="Amex" />
          <img src="/images/payments/rupay.png" alt="UPI" />
          <img src="/images/payments/visa.png" alt="RuPay" />
        </div>

        {/* COUNTRY */}
        <div className="footer-country">
          🇮🇳 INDIA
        </div>

        {/* COPYRIGHT */}
        <div className="footer-copy">
          © PUMA INDIA LTD, 2026. ALL RIGHTS RESERVED.<br />
          <span>IMPRINT AND LEGAL DATA</span>
        </div>
      </div>
    </footer>
  );
}
