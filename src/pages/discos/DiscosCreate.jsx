import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../../components/NavBar';

const DiscosCreate = () => {
  const navigate = useNavigate();

  const [disco, setDisco] = useState({
    nome: "",
    artista: "",
    genero: "",
    album: "",
    preco: "",
    imagem_url: "",
    descricao: "",
    faixas: ""
  });

  const handleChange = (e) => {
    setDisco({ ...disco, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/api/discos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(disco)
      });

      if (!response.ok) throw new Error("Erro ao cadastrar disco");

      navigate("/discos");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <NavBar />
      <div className="container mt-4">
        <h2>Adicionar Novo Disco</h2>

        <form onSubmit={handleSubmit} className="mt-3">
          
          <label className="form-label">Nome do Disco</label>
          <input
            type="text"
            name="nome"
            value={disco.nome}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Artista</label>
          <input
            type="text"
            name="artista"
            value={disco.artista}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Gênero</label>
          <input
            type="text"
            name="genero"
            value={disco.genero}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Álbum</label>
          <input
            type="text"
            name="album"
            value={disco.album}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Preço</label>
          <input
            type="number"
            name="preco"
            value={disco.preco}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">URL da Imagem</label>
          <input
            type="text"
            name="imagem_url"
            value={disco.imagem_url}
            onChange={handleChange}
            className="form-control mb-3"
            required
          />

          <label className="form-label">Descrição</label>
          <textarea
            name="descricao"
            value={disco.descricao}
            onChange={handleChange}
            className="form-control mb-3"
            rows="3"
          />

          <label className="form-label">Faixas</label>
          <textarea
            name="faixas"
            value={disco.faixas}
            onChange={handleChange}
            className="form-control mb-3"
            rows="4"
          />

          <button type="submit" className="btn btn-success w-100">
            Cadastrar Disco
          </button>
        </form>

      </div>
    </div>
  );
};

export default DiscosCreate;
