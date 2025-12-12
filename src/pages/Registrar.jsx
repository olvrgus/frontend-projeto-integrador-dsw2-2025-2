import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./discos.css";

const Registrar = () => {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    papel: "1", // padrão = usuário
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dadosParaEnviar = {
      ...form,
      papel: Number(form.papel),
    };

    try {
      const response = await fetch("http://localhost:3000/api/usuarios/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dadosParaEnviar),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.erro || "Erro ao cadastrar");
        return;
      }

      localStorage.setItem("token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Conta criada com sucesso!");

      if (data.user.papel === 0) {
        navigate("/dashboard/admin");
      } else {
        navigate("/dashboard/user");
      }
    } catch (error) {
      console.error("Erro:", error);
      alert("Erro de conexão com o servidor.");
    }
  };

  return (
    <div className="registrar-container">
      <h2 className="registrar-title">Criar Conta</h2>

      <form className="registrar-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nome">Nome:</label>
          <input
            type="text"
            className="form-control"
            id="nome"
            placeholder="Insira seu Nome"
            value={form.nome}
            onChange={(e) => setForm({ ...form, nome: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">E-mail:</label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Insira seu Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="senha">Senha</label>
          <input
            type="password"
            className="form-control"
            id="senha"
            placeholder="Insira sua Senha"
            value={form.senha}
            onChange={(e) => setForm({ ...form, senha: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="papel">Papel:</label>
          <select
            className="form-control"
            id="papel"
            value={form.papel}
            onChange={(e) => setForm({ ...form, papel: e.target.value })}
          >
            <option value="1">Usuário</option>
            <option value="0">Administrador</option>
          </select>
        </div>

        <button type="submit" className="btn-registrar">
          Registrar
        </button>

        <p style={{ marginTop: "12px" }}>
          Já tem conta? <Link to="/login">Fazer Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Registrar;
