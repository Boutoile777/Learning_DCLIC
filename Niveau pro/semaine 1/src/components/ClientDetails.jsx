import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ClientDetails = () => {
  const { id } = useParams();
  const [client, setClient] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/clients/${id}`);
        setClient(response.data);
      } catch (error) {
        console.error("Erreur :", error);
      }
    };
    fetchClient();
  }, [id]);

  const handleRetour = () => navigate("/clients");

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Détails du client</h1>

      {client.nom ? (
        <div className="card mx-auto" style={{ maxWidth: "500px" }}>
          <div className="card-body">
            <p><strong>Nom :</strong> {client.nom}</p>
            <p><strong>Adresse :</strong> {client.adresse}</p>
            <p><strong>Téléphone :</strong> {client.tel}</p>
            <div className="text-center">
              <button className="btn btn-secondary" onClick={handleRetour}>
                Retour à la liste
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-center">Chargement ou client introuvable...</p>
      )}
    </div>
  );
};

export default ClientDetails;
