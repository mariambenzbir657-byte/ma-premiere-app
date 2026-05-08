import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Common.css";

function Etudiant() {
  const navigate = useNavigate();
  const [ine, setIne] = useState(localStorage.getItem("ine") || "");
  const [confirmationCode, setConfirmationCode] = useState(
    localStorage.getItem("confirmationCode") || ""
  );
  const [captcha, setCaptcha] = useState(localStorage.getItem("captcha") || "");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    localStorage.setItem("ine", ine);
    localStorage.setItem("confirmationCode", confirmationCode);
    localStorage.setItem("captcha", captcha);
  }, [ine, confirmationCode, captcha]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (captcha !== "6442") {
      alert("Code captcha incorrect !");
      return;
    }

    if (!confirmationCode) {
      alert("Veuillez entrer votre code de confirmation !");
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
            <h1>🎓 Espace Étudiant</h1>
            <div className="header-buttons">
              <button
                className="back-btn"
                onClick={() => setSelectedOption(null)}
              >
                ← Retour au menu
              </button>
              <button className="logout-btn" onClick={handleLogout}>
                Déconnexion
              </button>
            </div>
          </div>

          <div className="content-section">
            {selectedOption === "resultats" && (
              <div className="resultats">
                <h2>📊 Résultats Scolaires</h2>
                <div className="info-card">
                  <table>
                    <thead>
                      <tr>
                        <th>Matière</th>
                        <th>Note</th>
                        <th>Appréciation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Mathématiques</td>
                      </tr>
                      <tr>
                        <td>Physique-Chimie</td>
                      </tr>
                      <tr>
                        <td>Français</td>
                      </tr>
                      <tr>
                        <td>Anglais</td>
                      </tr>
                      <tr>
                        <td>Histoire-Géo</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="stats">
                    <div className="stat-item">
                      <span>Moyenne Générale:</span>
                    </div>
                    <div className="stat-item">
                      <span>Rang:</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedOption === "absences" && (
              <div className="absences">
                <h2>📅 Absences</h2>
                <div className="info-card">
                  <h3>Suivi des Absences</h3>
                  <div className="absence-stats">
                    <div className="stat-box">
                      <h4>Total Absences</h4>
                    </div>
                    <div className="stat-box green">
                      <h4>Justifiées</h4>
                    </div>
                    <div className="stat-box red">
                      <h4>Non Justifiées</h4>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Motif</th>
                        <th>Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>03/12/2025</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {selectedOption === "emploi" && (
              <div className="emploi">
                <h2>📚 Emploi du Temps</h2>
                <div className="info-card">
                  <h3>Semaine du 10 au 14 Mars 2025</h3>
                  <table>
                    <thead>
                      <tr>
                        <th>Jour</th>
                        <th>Matière</th>
                        <th>Salle</th>
                        <th>Heure</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Lundi</td>
                        <td>Mathématiques</td>
                        <td>Salle 201</td>
                        <td>08h-10h</td>
                      </tr>
                      <tr>
                        <td>Lundi</td>
                        <td>Physique</td>
                        <td>Labo 3</td>
                        <td>10h-12h</td>
                      </tr>
                      <tr>
                        <td>Mardi</td>
                        <td>Français</td>
                        <td>Salle 105</td>
                        <td>09h-11h</td>
                      </tr>
                      <tr>
                        <td>Mercredi</td>
                        <td>Italie</td>
                        <td>Salle 203</td>
                        <td>08h-10h</td>
                      </tr>
                      <tr>
                        <td>Jeudi</td>
                        <td>Histoire</td>
                        <td>Salle 108</td>
                        <td>14h-16h</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {selectedOption === "documents" && (
              <div className="documents">
                <h2>📄 Documents</h2>
                <div className="info-card">
                  <h3>Mes Documents</h3>
                  <div className="doc-list">
                    <div className="doc-item">
                      <span>📋 Bulletin 2ème Trimestre</span>
                      <button>Télécharger</button>
                    </div>
                    <div className="doc-item">
                      <span>📅 Certificat de scolarité</span>
                      <button>Télécharger</button>
                    </div>
                    <div className="doc-item">
                      <span>🏫 Règlement intérieur</span>
                      <button>Voir</button>
                    </div>
                    <div className="doc-item">
                      <span>✉️ Attestation d'assiduité</span>
                      <button>Télécharger</button>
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
            <h1>🎓 Espace Étudiant</h1>
            <button className="logout-btn" onClick={handleLogout}>
              Déconnexion
            </button>
          </div>

          <div className="options-menu">
            <h3>📁 Menu Principal</h3>

            <div className="options-grid">
              <button
                className="option-card"
                onClick={() => setSelectedOption("resultats")}
              >
                <div className="option-icon">📊</div>
                <h4>Résultats Scolaires</h4>
                <p>Consulter vos notes et moyennes</p>
              </button>

              <button
                className="option-card"
                onClick={() => setSelectedOption("absences")}
              >
                <div className="option-icon">📅</div>
                <h4>Absences</h4>
                <p>Suivi de vos présences et absences</p>
              </button>

              <button
                className="option-card"
                onClick={() => setSelectedOption("emploi")}
              >
                <div className="option-icon">📚</div>
                <h4>Emploi du Temps</h4>
                <p>Voir votre planning hebdomadaire</p>
              </button>

              <button
                className="option-card"
                onClick={() => setSelectedOption("documents")}
              >
                <div className="option-icon">📄</div>
                <h4>Documents</h4>
                <p>Télécharger bulletins et attestations</p>
              </button>

              <button className="option-card">
                <div className="option-icon">✉️</div>
                <h4>Messagerie</h4>
                <p>Contacter vos professeurs</p>
              </button>

              <button className="option-card">
                <div className="option-icon">📖</div>
                <h4>Cours en ligne</h4>
                <p>Accéder aux ressources pédagogiques</p>
              </button>
            </div>
          </div>

          <div className="footer">
            <p>Année 2025-2026</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container etudiant-form">
      <div className="form-header">
        <h2>Portail Étudiant</h2>
        <p>Connexion à l'espace personnel</p>
        <button
          onClick={() => navigate(-1)}
          className="btn-retour"
          style={{
            marginTop: "20px",
            padding: "8px 16px",
            backgroundColor: "#ccc",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          ← Retour
        </button>
      </div>

      <form onSubmit={handleSubmit} className="login-form">
        <div className="input-group">
          <label>Identifiant (INE) :</label>
          <input
            type="text"
            value={ine}
            onChange={(e) => setIne(e.target.value)}
            placeholder="CIN"
            required
          />
        </div>

        <div className="input-group">
          <label>Code de confirmation :</label>
          <input
            type="text"
            value={confirmationCode}
            onChange={(e) => setConfirmationCode(e.target.value)}
            placeholder="code"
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

        <button type="submit" className="submit-button">
          Se Connecter
        </button>
      </form>

      <div className="form-footer">
        <p className="copyright">© 2025 - Tous droits réservés</p>
      </div>
    </div>
  );
}

export default Etudiant;
