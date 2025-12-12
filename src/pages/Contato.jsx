import React from "react";
import NavBar from "../components/NavBar";

const Contato = () => {
  return (
    <div>
      <NavBar />

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-7">

            <div className="card shadow-lg p-4">
              <h3 className="text-center mb-4">Fale Conosco</h3>

              <form>
                {/* Nome */}
                <div className="mb-3">
                  <label htmlFor="nome" className="form-label">Nome Completo</label>
                  <input
                    type="text"
                    className="form-control"
                    id="nome"
                    placeholder="Seu nome completo"
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">E-mail</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder="nome@exemplo.com"
                  />
                </div>

                {/* Telefone */}
                <div className="mb-3">
                  <label htmlFor="telefone" className="form-label">Telefone</label>
                  <input
                    type="tel"
                    className="form-control"
                    id="telefone"
                    placeholder="(xx) xxxxx-xxxx"
                  />
                </div>

                {/* Assunto */}
                <div className="mb-3">
                  <label htmlFor="assunto" className="form-label">Assunto</label>
                  <input
                    type="text"
                    className="form-control"
                    id="assunto"
                    placeholder="Ex: Problemas de acesso, dúvidas, elogios…"
                  />
                </div>

                {/* Mensagem */}
                <div className="mb-3">
                  <label htmlFor="mensagem" className="form-label">Mensagem</label>
                  <textarea
                    className="form-control"
                    id="mensagem"
                    rows="5"
                    placeholder="Digite sua mensagem aqui…"
                  ></textarea>
                </div>

                {/* Enviar */}
                <button type="submit" className="btn btn-success w-100">
                  Enviar Mensagem
                </button>
              </form>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Contato;
