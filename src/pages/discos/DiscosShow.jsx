import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavBar from '../../components/NavBar';

// ListaDiscos
const ListaDiscos = () => {
    const [discos, setDiscos] = useState([]);
    const [erro, setErro] = useState(null);

    const handleDelete = async (id) => {
        if (!confirm("Tem certeza que deseja excluir?")) return;

        try {
            const response = await fetch(`http://localhost:3000/api/discos/${id}`, {
                method: "DELETE",
                headers: {}
            });

            if (response.ok) {
                setDiscos(discos.filter(d => d.id !== id));
            } else {
                alert("Erro ao excluir. Verifique se você tem permissão.");
            }
        } catch (error) {
            console.error(error);
            alert("Erro de conexão.");
        }
    };

    useEffect(() => {
        const fetchDiscos = async () => {
            try {
                const response = await fetch("http://localhost:3000/api/discos", {
                    headers: {}
                });
                if(!response.ok) throw new Error("Erro ao buscar dados");
                const data = await response.json();
                setDiscos(data);
            } catch (err) {
                setErro(err.message);
            }
        }
        fetchDiscos();
    }, []);

    if (erro) return <div className="alert alert-danger">{erro}</div>;

    return (
        <div className='row'>
            {discos.map(disco =>
                <div className='col-lg-6 col-12 my-2' key={disco.id}>
                    <div className="card text-center h-100">
                        <div className="card-header d-flex justify-content-between">
                            <span>De: {disco.Usuarios_id}</span>
                            <span>Para: {disco.Usuarios_id_destinatario}</span>
                        </div>
                        <div className="card-body">
                            <h5 className="card-title">ID: {disco.id}</h5>
                            <p className="card-text text-start p-2 bg-light rounded">{disco.mensagem}</p>
                            <div className="d-flex justify-content-center gap-2 mt-3">
                                <Link to={`/discos/edit/${disco.id}`} className='btn btn-primary'>
                                    <i className="bi bi-pencil"></i> Editar
                                </Link>
                                <button onClick={() => handleDelete(disco.id)} className='btn btn-danger'>
                                    <i className="bi bi-trash"></i> Excluir
                                </button>
                            </div>
                        </div>
                        <div className="card-footer text-body-secondary">
                            Enviado em: {new Date(disco.data_criacao || Date.now()).toLocaleDateString()}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// DiscosShow
const DiscosShow = () => {
    return (
        <div>
            <NavBar />
            <div className="container my-4">
                <ListaDiscos />
            </div>
        </div>
    );
};

export default DiscosShow;
