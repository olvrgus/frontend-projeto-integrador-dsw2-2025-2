import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import NavBar from '../../components/NavBar';

const DiscosEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [disco, setDisco] = useState({
    Usuarios_id: "",
    Usuarios_id_destinatario: "",
    mensagem: ""
  });

  const [erro, setErro] = useState(null);

  useEffect(() => {
    const fetchDisco = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/discos/${id}`);
        if (!response.ok) throw new Error("Erro ao carregar disco");
        const data = await response.json();
        setDisco(data);
      } catch (err) {
        setErro(err.message);
      }
    };
    fetchDisco();
  }, [id]);

  const handleChange = (e) => {
    setDisco({ ...disco, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`http://localhost:3000/api/discos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(disco)
      });

      if (!response.ok) throw new Error("Erro ao atualizar disco");

      navigate("/discos");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <NavBar />
      <div className="container mt-4">
        <h2>Adicionar Disco{id}</h2>

        {erro && <div className="alert alert-danger">{erro}</div>}

        <form onSubmit={handleSubmit} className="mt-3">

          <label className="form-label">Nome do Disco</label>
          <input
            type="text"
            name="Usuarios_id"
            value={disco.Usuarios_id}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Artista</label>
          <input
            type="text"
            name="Usuarios_id_destinatario"
            value={disco.Usuarios_id_destinatario}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Gênero</label>
          <input
            type="text"
            name="Usuarios_id_destinatario"
            value={disco.Usuarios_id_destinatario}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Álbum</label>
          <input
            type="text"
            name="Usuarios_id_destinatario"
            value={disco.Usuarios_id_destinatario}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Álbum</label>
          <input
            type="text"
            name="Usuarios_id_destinatario"
            value={disco.Usuarios_id_destinatario}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Preço</label>
          <input
            type="text"
            name="Usuarios_id_destinatario"
            value={disco.Usuarios_id_destinatario}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">URL da imagem</label>
          <input
            type="text"
            name="Usuarios_id_destinatario"
            value={disco.Usuarios_id_destinatario}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Descrição</label>
          <input
            type="text"
            name="Usuarios_id_destinatario"
            value={disco.Usuarios_id_destinatario}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Faixas</label>
          <input
            type="text"
            name="Usuarios_id_destinatario"
            value={disco.Usuarios_id_destinatario}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />


          <button type="submit" className="btn btn-success w-100">Adicionar novo disco</button>
        </form>
      </div>
    </div>
  );
};

export default DiscosEdit;
