import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="bg-body">
      {/* SVG Icons */}
      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'none' }}>
        <symbol id="search" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
          <title>Search</title>
          <path fill="currentColor" d="M19 3C13.488 3 9 7.488 9 13c0 2.395.84 4.59 2.25 6.313L3.281 27.28l1.439 1.44l7.968-7.969A9.922 9.922 0 0 0 19 23c5.512 0 10-4.488 10-10S24.512 3 19 3zm0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8s-8-3.57-8-8s3.57-8 8-8z" />
        </symbol>
        <symbol xmlns="http://www.w3.org/2000/svg" id="user" viewBox="0 0 16 16">
          <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3Zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        </symbol>
      </svg>

      <header style={{ borderBottom: 'none', backgroundColor: 'whitesmoke' }}>
        <nav className="navbar navbar-expand-lg" style={{ marginTop: '29px', marginBottom: '0px', paddingBottom: '30px' }}>
          <div>
            <Link 
              to="/" 
              style={{ 
                fontFamily: 'Cinzel, sans-serif', 
                fontSize: '40px', 
                paddingLeft: '0%', 
                fontWeight: 500, 
                color: '#000000',
                textDecoration: 'none'
              }}
            >
              <span style={{ textAlign: 'left' }}>Pawnics.</span>
            </Link>
          </div>
          
          <div className="container" style={{ borderColor: 'white', paddingLeft: '40px' }}>
            <ul className="navbar-nav">
              <li className="nav-item" style={{ whiteSpace: 'nowrap', fontFamily: 'Poppins, sans-serif', color: '#000', fontWeight: 300 }}>
                <Link className="nav-link btn btn-secondary" to="/pets/dogs">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 172 172" style={{ fill: '#000000' }}>
                    <g fill="none" fillRule="nonzero" stroke="none" strokeWidth="1">
                      <path d="M0,172v-172h172v172z" fill="none"></path>
                      <g fill="#01533b">
                        <path d="M109.865,3.44c-0.3225,0.01344 -0.55094,0.1075 -0.86,0.215c-1.23625,0.43 -2.20375,1.49156 -2.365,2.795l-6.235,49.9875l40.635,20.5325v-15.05h17.2c1.37063,0 2.58,-0.77937 3.1175,-2.0425l10.32,-24.08c0.36281,-0.84656 0.45688,-1.8275 0.1075,-2.6875c-0.34937,-0.86 -1.075,-1.58562 -1.935,-1.935l-34.4,-13.76c-0.40312,-0.16125 -0.84656,-0.215 -1.29,-0.215h-8.9225l-12.685,-12.7925c-0.69875,-0.69875 -1.73344,-1.02125 -2.6875,-0.9675z"></path>
                      </g>
                    </g>
                  </svg>
                </Link>
              </li>
              
              <li className="nav-item" style={{ whiteSpace: 'nowrap', fontFamily: 'Poppins, sans-serif', color: '#000', fontWeight: 300, paddingLeft: '0px' }}>
                <Link className="nav-link btn btn-secondary" to="/pets/cats">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 172 172" style={{ fill: '#000000' }}>
                    <g fill="none" fillRule="nonzero" stroke="none" strokeWidth="1">
                      <path d="M0,172v-172h172v172z" fill="none"></path>
                      <g fill="#01533b">
                        <path d="M51.6,13.76c-1.89978,0.00019 -3.43981,1.54022 -3.44,3.44c0,15.41611 1.65091,25.99396 3.35265,32.80094"></path>
                      </g>
                    </g>
                  </svg>
                </Link>
              </li>
              
              <li className="nav-item">
                <Link className="nav-link" to="/about" style={{ color: '#000', fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}>
                  About Us
                </Link>
              </li>
              
              <li className="nav-item">
                <Link className="nav-link" to="/pets" style={{ color: '#000', fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}>
                  Find Pets
                </Link>
              </li>
              
              <li className="nav-item">
                <Link className="nav-link" to="/events" style={{ color: '#000', fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}>
                  Events
                </Link>
              </li>
              
              <li className="nav-item">
                <Link className="nav-link" to="/volunteer" style={{ color: '#000', fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}>
                  Volunteer
                </Link>
              </li>
              
              <li className="nav-item">
                <Link className="nav-link" to="/donate" style={{ color: '#000', fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}>
                  Donate
                </Link>
              </li>
            </ul>
            
            <ul className="navbar-nav ms-auto">
              {user ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/account" style={{ color: '#000', fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}>
                      {user.displayName}
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/add-pet" style={{ color: '#000', fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}>
                      Add Pet
                    </Link>
                  </li>
                  <li className="nav-item">
                    <button 
                      className="nav-link btn btn-link" 
                      onClick={handleLogout}
                      style={{ color: '#000', fontFamily: 'Poppins, sans-serif', fontWeight: 300, border: 'none', background: 'none' }}
                    >
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login" style={{ color: '#000', fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}>
                      Login
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/register" style={{ color: '#000', fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}>
                      Register
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="py-5" style={{ backgroundColor: '#f8f9fa', marginTop: '50px' }}>
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h5 style={{ fontFamily: 'Cinzel, sans-serif', fontWeight: 500 }}>Pawnics.</h5>
              <p style={{ fontFamily: 'Poppins, sans-serif', color: '#666' }}>
                Connecting loving homes with pets in need.
              </p>
            </div>
            <div className="col-md-6">
              <div className="row">
                <div className="col-md-6">
                  <h6 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 500 }}>Quick Links</h6>
                  <ul className="list-unstyled">
                    <li><Link to="/pets" style={{ color: '#666', textDecoration: 'none' }}>Find Pets</Link></li>
                    <li><Link to="/about" style={{ color: '#666', textDecoration: 'none' }}>About Us</Link></li>
                    <li><Link to="/volunteer" style={{ color: '#666', textDecoration: 'none' }}>Volunteer</Link></li>
                    <li><Link to="/donate" style={{ color: '#666', textDecoration: 'none' }}>Donate</Link></li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <h6 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 500 }}>Connect</h6>
                  <ul className="list-unstyled">
                    <li><a href="#" style={{ color: '#666', textDecoration: 'none' }}>Facebook</a></li>
                    <li><a href="#" style={{ color: '#666', textDecoration: 'none' }}>Instagram</a></li>
                    <li><a href="#" style={{ color: '#666', textDecoration: 'none' }}>Twitter</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <hr />
          <div className="row">
            <div className="col-12 text-center">
              <p style={{ fontFamily: 'Poppins, sans-serif', color: '#666', marginBottom: 0 }}>
                © 2024 Pawnics. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;