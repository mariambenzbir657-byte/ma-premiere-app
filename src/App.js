// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Home from './Home';
import EtudiantPage from './Etudiant';
import EnseignantPage from './Enseignant';
import AdminDashboard from './Admin';
import './App1.css';

function App() {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/etudiant/*" element={<EtudiantPage />} />
          <Route path="/enseignant/*" element={<EnseignantPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
  
    </Router>
  );
}

export default App;