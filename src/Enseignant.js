import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Enseignant.css';
function Enseignant() {
  const navigate = useNavigate(); 

  const [matricule, setMatricule] = useState(localStorage.getItem('matricule') || '');
  const [password, setPassword] = useState(localStorage.getItem('password') || '');
  const [captcha, setCaptcha] = useState(localStorage.getItem('captcha') || '');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    localStorage.setItem('matricule', matricule);
    localStorage.setItem('password', password);
    localStorage.setItem('captcha', captcha);
  }, [matricule, password, captcha]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (captcha !== "6442") {
      alert("Code captcha incorrect !");
      return;
    }
    if (!matricule) {
      alert("Veuillez entrer votre numéro matricule !");
      return;
    }
    setIsLoggedIn(true);
  };
  const handleLogout = () => {
    setIsLoggedIn(false);
    setSelectedOption(null);
  };
  if (isLoggedIn && selectedOption) {
    return (
      <div className="app-container">
        <div className="dashboard">
          <div className="header">
            <h1>👨‍🏫 Espace Enseignant</h1>
            <div className="header-buttons">
              <button className="back-btn" onClick={() => setSelectedOption(null)}>
                ← Retour au menu
              </button>
              <button className="logout-btn" onClick={handleLogout}>
                Déconnexion
              </button>
            </div>
          </div>
          <div className="content-section">
            {selectedOption === 'eleves' && (
              <div className="eleves-section">
                <h2>👥 Liste des Élèves </h2>
                <div className="info-card">
                  <div className="table-header">
                    <h3>Gestion des élèves</h3>
                    <button className="action-btn">
                      + Ajouter une note
                    </button>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Nom de l'élève</th>
                        <th>Moyenne</th>
                        <th>Absences</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                  </table>
                  <div className="table-footer">
                    <p>Total élèves:</p>
                    <p>Moyenne de classe:</p>
                  </div>
                </div>
              </div>
            )}
            {selectedOption === 'emploi' && (
              <div className="emploi-section">
                <h2>📅 Emploi du Temps</h2>
                <div className="info-card">
                  <h3>Mes cours - Semaine 10</h3>
                  <table>
                    <thead>
                      <tr>
                        <th>Jour</th>
                        <th>Heure</th>
                        <th>Classe</th>
                        <th>Salle</th>
                        <th>Statut</th>
                      </tr>
                    </thead>
                  </table>
                  <div className="emploi-stats">
                    <div className="stat-item">
                      <h4>Total heures/semaine</h4>
                      <p className="stat-value">18h</p>
                    </div>
                    <div className="stat-item">
                      <h4>Nombre de classes</h4>
                      <p className="stat-value">3</p>
                    </div>
                    <div className="stat-item">
                      <h4>Cours cette semaine</h4>
                      <p className="stat-value">6</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
             {selectedOption === 'notes' && (
              <div className="notes-section">
                <h2>📝 Gestion des Notes</h2>
                <div className="info-card">
                  <div className="notes-header">
                    <h3>Déposer les notes </h3>
                    <select className="class-select">
                      <option>Sélectionner une classe</option>
                      <option>Terminale S</option>
                      <option>Première</option>
                      <option>Seconde</option>
                    </select>
                  </div>
                  <div className="notes-form">
                    <div className="form-group">
                      <label>Type d'évaluation:</label>
                      <select>
                        <option>Contrôle continu</option>
                        <option>Devoir surveillé</option>
                        <option>Examen trimestriel</option>
                        <option>Projet</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Date de l'évaluation:</label>
                      <input type="date" defaultValue="2025-03-15" />
                    </div>
                    <div className="form-group">
                      <label>Coefficient:</label>
                      <input type="number" defaultValue="2" min="1" max="5" />
                    </div>
                  </div>
                  <h4>Saisir les notes:</h4>
                  <table>
                    <thead>
                      <tr>
                        <th>Élève</th>
                        <th>Note /20</th>
                        <th>Appréciation</th>
                      </tr>
                    </thead>
                  </table>
                  <div className="form-actions">
                    <button className="btn-large btn-primary">💾 Enregistrer les notes</button>
                    <button className="btn-large btn-secondary">📤 Publier aux élèves</button>
                  </div>
                </div>
              </div>
            )}
            {selectedOption === 'absences' && (
              <div className="absences-section">
                <h2>📋 Gestion des Absences</h2>
                <div className="info-card">
                  <div className="absences-header">
                    <h3>Déclarer une absence</h3>
                    <button className="btn-primary">+ Nouvelle déclaration</button>
                  </div>
                  <div className="declaration-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Classe:</label>
                        <select>
                          <option>Terminale S</option>
                          <option>Première</option>
                          <option>Seconde</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Date:</label>
                        <input type="date" defaultValue="2025-03-15" />
                      </div>
                      <div className="form-group">
                        <label>Heure du cours:</label>
                        <select>
                          <option>08h-10h</option>
                          <option>10h-12h</option>
                          <option>14h-16h</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Élèves absents:</label>
                    </div>
                    <div className="form-group">
                      <label>Motif:</label>
                      <textarea 
                        placeholder="Préciser le motif de l'absence..."
                        rows="3"
                      ></textarea>
                    </div>
                  </div>
                  <h4>Absences récentes:</h4>
                  <table>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Élève</th>
                        <th>Cours</th>
                        <th>Motif</th>
                        <th>Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>10/03/2025</td>
                        <td>Pierre Durand</td>
                        <td>Mathématiques - 08h</td>
                        <td>Maladie</td>
                        <td><span className="status-justified">✅ Justifiée</span></td>
                      </tr>
                      <tr>
                        <td>05/03/2025</td>
                        <td>Thomas Leroy</td>
                        <td>Mathématiques - 14h</td>
                        <td>Retard</td>
                        <td><span className="status-unjustified">❌ Non justifiée</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {selectedOption === 'documents' && (
              <div className="documents-section">
                <h2>📚 Ressources Pédagogiques</h2>
                <div className="info-card">
                  <h3>Mes documents et ressources</h3>
                  <div className="resources-grid">
                    <div className="resource-card">
                      <div className="resource-icon">📄</div>
                      <h4>Cours PDF</h4>
                      <p>Fichiers de cours</p>
                      <button className="btn-resource">Ouvrir</button>
                    </div>
                    <div className="resource-card">
                      <div className="resource-icon">📊</div>
                      <h4>Statistiques</h4>
                      <p>Analyses des résultats</p>
                      <button className="btn-resource">Consulter</button>
                    </div>
                    <div className="resource-card">
                      <div className="resource-icon">🎬</div>
                      <h4>Vidéos</h4>
                      <p>Supports vidéo</p>
                      <button className="btn-resource">Regarder</button>
                    </div>
                    <div className="resource-card">
                      <div className="resource-icon">📋</div>
                      <h4>Devoirs</h4>
                      <p>Archives des devoirs</p>
                      <button className="btn-resource">Voir</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
  if (isLoggedIn) {
    return (
      <div className="app-container">
        <div className="dashboard">
          <div className="header">
            <h1>👨‍🏫 Espace Enseignant</h1>
            <button className="logout-btn" onClick={handleLogout}>
              Déconnexion
            </button>
          </div>
          <div className="options-menu">
            <h3>📋 Menu Enseignant</h3>
            <div className="options-grid">
              <button className="option-card teacher-option" onClick={() => setSelectedOption('eleves')}>
                <div className="option-icon">👥</div>
                <h4>Gestion des élèves</h4>
                <p>Liste des élèves et suivi</p>
              </button>
              <button className="option-card teacher-option" onClick={() => setSelectedOption('emploi')}>
                <div className="option-icon">📅</div>
                <h4>Emploi du temps</h4>
                <p>Voir mon planning</p>
              </button>
              <button className="option-card teacher-option" onClick={() => setSelectedOption('notes')}>
                <div className="option-icon">📝</div>
                <h4>Notes et évaluations</h4>
                <p>Saisir et gérer les notes</p>
              </button>
              <button className="option-card teacher-option" onClick={() => setSelectedOption('absences')}>
                <div className="option-icon">📋</div>
                <h4>Absences</h4>
                <p>Déclarer et suivre les absences</p>
              </button>
              <button className="option-card teacher-option" onClick={() => setSelectedOption('documents')}>
                <div className="option-icon">📚</div>
                <h4>Ressources</h4>
                <p>Documents pédagogiques</p>
              </button>
              <button className="option-card teacher-option">
                <div className="option-icon">✉️</div>
                <h4>Communication</h4>
                <p>Contacter élèves et parents</p>
              </button>
            </div>
          </div>

          <div className="footer">
            <p>• Année scolaire 2025-2026</p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="form-container teacher-form">
      <div className="form-header">
        <h2>Portail Enseignant</h2>
        <p>Connexion à l'espace professeur</p>
        <button
          onClick={() => navigate(-1)}
          className="btn-retour"
          style={{
            marginTop: '20px',
            padding: '8px 16px',
            backgroundColor: '#ccc',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          ← Retour
        </button>
      </div>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="input-group">
          <label>Numéro matricule :</label>
          <input
            type="text"
            value={matricule}
            onChange={(e) => setMatricule(e.target.value)}
            placeholder="matricule"
            required
          />
        </div>
        <div className="input-group">
          <label>Mot de passe :</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            required
          />
        </div>
        <div className="captcha-section">
          <label>Code de sécurité :</label>
          <div className="captcha-display">
            <span className="captcha-numbers">6 4 4 2</span>
          </div>
          <input
            type="text"
            value={captcha}
            onChange={(e) => setCaptcha(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="submit-button teacher-btn">
          Se Connecter
        </button>
      </form>
      <div className="form-footer">
        <p className="copyright">© 2025 - Espace Enseignant </p>
      </div>
    </div>
  );
}
export default Enseignant;