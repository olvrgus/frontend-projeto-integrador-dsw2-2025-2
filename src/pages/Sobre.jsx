import React from "react";
import NavBar from "../components/NavBar";
import "./discos.css";

const Sobre = () => {
  return (
    <>
      <NavBar />

      <section className="sobre-hero d-flex flex-column justify-content-center align-items-center text-center">
        <h1 className="display-4 fw-bold text-light">Sobre a DOOM’S DISKS</h1>
        <p className="text-light fs-5 mt-3 w-75">
          Uma curadoria independente dedicada a celebrar música, cultura e discos que marcaram gerações.
        </p>
      </section>

      <div className="container my-5">

        <div className="card shadow-lg border-0 p-5 mb-5 sobre-card rounded-4">
          <h2 className="fw-bold mb-3 text-uppercase">Nossa História</h2>
          <p className="fs-5 text-muted">
            A DOOM’S DISKS nasceu da paixão por garimpar música boa — das raridades escondidas
            nos sebos ao brilho dos lançamentos independentes. O projeto começou de um jeito simples:
            catalogar discos para amigos colecionadores, mas cresceu e virou uma vitrine completa para quem
            respira cultura musical.
          </p>
          <p className="fs-5 text-muted">
            A vibe sempre foi essa: trazer seleção de qualidade, conteúdo organizado e um
            catálogo pensado para quem realmente entende e valoriza o som.
          </p>
        </div>

        <div className="card shadow-lg border-0 p-5 mb-5 sobre-card rounded-4">
          <h2 className="fw-bold mb-3 text-uppercase">O que a gente acredita</h2>

          <ul className="fs-5 text-muted">
            <li className="mb-2">Música é cultura, memória e identidade.</li>
            <li className="mb-2">Discos contam histórias — e cada um merece destaque.</li>
            <li className="mb-2">Curadoria importa. Qualidade vem antes de quantidade.</li>
            <li className="mb-2">A comunidade musical é mais forte unida.</li>
          </ul>
        </div>

        <div className="card shadow-lg border-0 p-5 mb-5 sobre-card rounded-4 text-center">
          <h2 className="fw-bold mb-3 text-uppercase">Entre em Contato</h2>
          <p className="fs-5 text-muted">
            Quer sugerir um álbum, tirar dúvidas ou trocar ideia sobre música?
            A gente responde rapidinho.
          </p>

          <p className="fs-5 mt-4">
            <strong>Email:</strong> contato@doomsdisks.com
          </p>
          <p className="fs-5">
            <strong>Instagram:</strong> @doomsdisks
          </p>
        </div>

      </div>
    </>
  );
};

export default Sobre;
