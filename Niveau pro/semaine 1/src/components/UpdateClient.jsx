import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateClient = () => {
  const { id } = useParams();
  const [client, setClient] = useState({ nom: "", adresse: "", tel: "" });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClient = async () => {
      const response = await axios.get(`http://localhost:3001/clients/${id}`);
      setClient(response.data);
    };
    fetchClient();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:3001/clients/${id}`, client);
    navigate("/clients", { replace: true });
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Mettre à jour le client</h1>

      <div className="card mx-auto p-4" style={{ maxWidth: "500px" }}>
        <form onSubmit={handleUpdate}>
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
            <button type="submit" className="btn btn-primary">
              Mettre à jour
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateClient;
