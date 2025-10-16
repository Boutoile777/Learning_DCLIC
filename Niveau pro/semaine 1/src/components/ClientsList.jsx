import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ClientsList() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("http://localhost:3001/clients");
      setClients(response.data);
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce client ?")) {
      await axios.delete(`http://localhost:3001/clients/${id}`);
      setClients(clients.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Liste des clients</h1>

      <div className="text-center mb-3">
        <Link to="/clients/create" className="btn btn-success">
          Ajouter
        </Link>
      </div>

      <table className="table table-bordered table-hover text-center">
        <thead className="table-dark">
          <tr>
            <th>Nom</th>
            <th>Adresse</th>
            <th>Téléphone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id}>
              <td>
                <Link to={`/clients/${client.id}`}>{client.nom}</Link>
              </td>
              <td>{client.adresse}</td>
              <td>{client.tel}</td>
              <td>
                <Link
                  to={`/clients/${client.id}/update`}
                  className="btn btn-primary btn-sm me-2"
                >
                  Modifier
                </Link>
                <button
                  onClick={() => handleDelete(client.id)}
                  className="btn btn-danger btn-sm"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ClientsList;
