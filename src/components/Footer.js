import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-6" id="left-footer">
            <div className="footer-content">
              <h3 className="footer-brand" style={{fontFamily: 'var(--ff-cinzel)', fontSize: '2rem', marginBottom: '20px'}}>
                Pawnics.
              </h3>
              <p>Find your new best friend today or help someone else find one.</p>
              <div className="social-links mt-3">
                <a href="#" className="fa fa-facebook me-2" aria-label="Facebook"></a>
                <a href="#" className="fa fa-twitter me-2" aria-label="Twitter"></a>
                <a href="#" className="fa fa-instagram me-2" aria-label="Instagram"></a>
                <a href="#" className="fa fa-whatsapp me-2" aria-label="WhatsApp"></a>
              </div>
            </div>
          </div>
          <div className="col-md-6" id="right-footer">
            <div className="footer-links">
              <h5 className="mb-3">Quick Links</h5>
              <ul className="footer-list list-unstyled">
                <li className="footer-list-item mb-2">
                  <Link to="/" className="footer-link">Home</Link>
                </li>
                <li className="footer-list-item mb-2">
                  <Link to="/pets/dogs" className="footer-link">Dogs</Link>
                </li>
                <li className="footer-list-item mb-2">
                  <Link to="/pets/cats" className="footer-link">Cats</Link>
                </li>
                <li className="footer-list-item mb-2">
                  <Link to="/about" className="footer-link">About Us</Link>
                </li>
                <li className="footer-list-item mb-2">
                  <Link to="/events" className="footer-link">Events</Link>
                </li>
                <li className="footer-list-item mb-2">
                  <Link to="/contact" className="footer-link">Contact</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <hr className="my-4" style={{borderColor: 'var(--white_50)'}} />
        
        <div className="row">
          <div className="col-12">
            <div className="copyright center">
              <p className="mb-0">
                © 2024 Pawnics. All rights reserved. 
                <span className="ms-2">
                  Made with <span style={{color: 'var(--pistachio)'}}>♥</span> for pets and their families.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;