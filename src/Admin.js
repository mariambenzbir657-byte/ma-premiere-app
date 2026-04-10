// components/Layout/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './App1.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="logo-icon">🎯</span>
          <span className="logo-text">Plaisir Étudiant</span>
        </Link>

        <div className="navbar-links">
          <Link 
            to="/" 
            className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
          >
            Accueil
          </Link>
          <Link 
            to="/etudiant" 
            className={`nav-item ${location.pathname.includes('/etudiant') ? 'active' : ''}`}
          >
            Étudiant
          </Link>
          <Link 
            to="/enseignant" 
            className={`nav-item ${location.pathname.includes('/enseignant') ? 'active' : ''}`}
          >
            Enseignant
          </Link>
          <Link 
            to="/admin" 
            className={`nav-item ${location.pathname.includes('/admin') ? 'active' : ''}`}
          >
            Admin
          </Link>
        </div>

        <div className="navbar-user">
          <span className="user-greeting">Connecté en tant que Visiteur</span>
          <button className="login-btn">Se connecter</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;