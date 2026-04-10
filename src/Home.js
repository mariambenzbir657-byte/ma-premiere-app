import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const [profil, setProfil] = useState("");
  const [departement, setDepartement] = useState("");
  const [niveau, setNiveau] = useState("");
  const [matiere, setMatiere] = useState("");
  const [typeCours, setTypeCours] = useState(""); 
  const navigate = useNavigate();
  const departementsList = [
    { label: "TI", value: "ti" },
    { label: "Management", value: "management" },
    { label: "Génie électrique", value: "genie-electrique" },
    { label: "Génie mécanique", value: "genie-mecanique" },
  ];
  const niveauxList = [
    { label: "1ère année", value: "1" },
    { label: "2ème année", value: "2" },
    { label: "3ème année", value: "3" },
  ];
  const matieresList = ["Programmation", "Math", "Réseaux", "Physique", "Gestion"];
  const typesCoursList = ["Cours","TP"]; 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (profil === "enseignant") {
      if (!matiere || !typeCours) {
        alert("Veuillez choisir la matière et le type du cours.");
        return;
      }
      navigate(`/enseignant?matiere=${matiere}&type=${typeCours}`);
      return;
    }
    if (!departement || !niveau) {
      alert("Veuillez remplir tous les champs.");
      return;
    }
    navigate(`/etudiant/${departement}?niveau=${niveau}`);
  };
  return (
    <div className="accueil-simple">
      <div className="en-tete-simple">
        <h1>🏫 Système de Gestion</h1>
        <p>Sélectionnez votre profil pour continuer</p>
      </div>
      <form className="selection-form" onSubmit={handleSubmit}>
        <div className="section-select">
          <h2>👤 Sélectionnez votre profil</h2>
          <select value={profil} onChange={(e) => setProfil(e.target.value)}>
            <option value="">-- Choisir un profil --</option>
            <option value="etudiant">👨‍🎓 Étudiant</option>
            <option value="enseignant">👨‍🏫 Enseignant</option>
          </select>
        </div>
        {profil === "etudiant" && (
          <>
            <div className="section-select">
              <h2>🏛️ Département</h2>
              <select value={departement} onChange={(e) => setDepartement(e.target.value)}>
                <option value="">-- Choisir un Département --</option>
                {departementsList.map(dep => (
                  <option key={dep.value} value={dep.value}>{dep.label}</option>
                ))}
              </select>
            </div>
            <div className="section-select">
              <h2>📘 Niveau</h2>
              <select value={niveau} onChange={(e) => setNiveau(e.target.value)}>
                <option value="">-- Choisir un niveau --</option>
                {niveauxList.map(niv => (
                  <option key={niv.value} value={niv.value}>{niv.label}</option>
                ))}
              </select>
            </div>
          </>
        )}
        {profil === "enseignant" && (
          <>
            <div className="section-select">
              <h2>📚 Votre Matière</h2>
              <select value={matiere} onChange={(e) => setMatiere(e.target.value)}>
                <option value="">-- Choisir une Matière --</option>
                {matieresList.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
            <div className="section-select">
              <h2>📄 Type de cours</h2>
              <select value={typeCours} onChange={(e) => setTypeCours(e.target.value)}>
                <option value="">-- Choisir le type --</option>
                {typesCoursList.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </>
        )}  
        <button type="submit" className="btn-acceder" disabled={!profil}>
          Accéder au système
        </button>
      </form>
    </div>
  );
}
export default Home;
