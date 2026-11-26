import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <h4 className="footer-logo">
              <i className="bi bi-heart-pulse-fill"></i> Dr. Soniya Dental Care
            </h4>

            <p>
              Helping you maintain a healthy smile with comfortable,
              personalised dental care.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h5>Quick Links</h5>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="col-6 col-lg-2">
            <h5>Account</h5>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
          </div>

          <div className="col-lg-4">
            <h5>Book Your Visit</h5>
            <p>Take the first step towards a healthier smile.</p>
            <a href="#appointment" className="btn footer-btn">
              Book Appointment
            </a>
          </div>
        </div>

        <hr />

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Dr. Soniya Dental Care. All rights reserved.</p>
          <p>Designed with <i className="bi bi-heart-fill"></i> for healthy smiles.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;