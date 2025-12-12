import React from 'react';
import Disco from "../../components/Disco";
import NavBar from '../../components/NavBar';
import { Link } from 'react-router-dom';
import "./discos.css";

const DiscosIndex = () => {
  const [discos, setDiscos] = React.useState([]);

  React.useEffect(() => {
    const fetchDiscos = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/discos");
        const json = await response.json();
        setDiscos(Array.isArray(json) ? json : json.data || json.discos || []);
      } catch (err) {
        console.error("Erro ao buscar discos:", err);
      }
    };

    fetchDiscos();
  }, []);

  return (
    <>
      <NavBar />

      {/* TÍTULO */}
      <div className="title-custom text-center">
        <h1>DOOM'S DISKS</h1>
      </div>

      {/* HERO SECTION EXATAMENTE IGUAL AO DA FOTO */}
      <section className="hero-split">

        {/* LADO ESQUERDO (BRANCO) */}
        <div className="hero-left-white">
          <img src="/1.png" alt="Logo" className="hero-logo" width={300} height={500}/>

          <p className="hero-text">
            Doom’s Disk é uma loja especializada em discos raros e clássicos da música mundial,
            trazendo variedade, qualidade e história para colecionadores e admiradores da cultura do vinil.
          </p>

          <Link to="/sobre" className="hero-link">VER MAIS →</Link>
        </div>

        {/* LADO DIREITO (IMAGEM) */}
        <div className="hero-right-img">
          <img
            src="/vinil.png"
            alt="Discos"
          />
        </div>

      </section>

      {/* LISTA DE DISCOS */}
      <div className="container text-start">
        <Link to="/discos/create" className="btn btn-primary m-4">
          Criar Disco
        </Link>

        <div className="row">
          {discos.map((disco) => (
            <Disco key={disco.id} disco={disco} />
          ))}
        </div>
      </div>
    </>
  );
};

export default DiscosIndex;
