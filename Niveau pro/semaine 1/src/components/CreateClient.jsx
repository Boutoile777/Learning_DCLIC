import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CreateClient = () => {
  const [client, setClient] = useState({ nom: "", adresse: "", tel: "" });
  const navigate = useNavigate();

  const handleCreate = async () => {
    await axios.post("http://localhost:3001/clients", client);
    navigate("/clients", { replace: true });
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Créer un nouveau client</h1>

      <div className="card mx-auto p-4" style={{ maxWidth: "500px" }}>
        <form>
          <div className="mb-3">
            <label className="form-label">Nom du client</label>
            <input
              type="text"
              className="form-control"
              value={client.nom}
              onChange={(e) => setClient({ ...client, nom: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Adresse</label>
            <input
              type="text"
              className="form-control"
              value={client.adresse}
              onChange={(e) =>
                setClient({ ...client, adresse: e.target.value })
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Téléphone</label>
            <input
              type="text"
              className="form-control"
              value={client.tel}
              onChange={(e) => setClient({ ...client, tel: e.target.value })}
            />
          </div>

          <div className="text-center">
            <button
              type="button"
              className="btn btn-success"
              onClick={handleCreate}
            >
              Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateClient;
