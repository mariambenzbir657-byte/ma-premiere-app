import { useNavigate } from "react-router-dom";
import "./"
function Accueil() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/"); 
  };

  return (
    <div>

      
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          padding: "20px"
        }}
      >
        <button
          onClick={handleLogout}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          Déconnexion
        </button>
      </div>

      
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Bonjour a tous ! 🎉</h1>
        <p>Vous êtes connecté.</p>
      </div>

    </div>
  );
}

export default Accueil;