import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeButton from './ThemeButton'
import './NavBar.css'

const NavBar = () => {
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary navbar-custom">
            <div className="container-fluid">

                <Link className='navbar-brand' to="/">Doom's Disk</Link>

                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarSupportedContent" 
                    aria-controls="navbarSupportedContent" 
                    aria-expanded="false" 
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">

                    {/* LINKS CENTRAIS */}
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/discos">Discos</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/sobre">Sobre</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/contato">Contato</NavLink>
                        </li>
                    </ul>

                    {/* LOGIN / REGISTRAR / TEMA */}
                    <div className="d-flex align-items-center gap-2">

                        <Link to="/login" className="btn btn-outline-sucess">
                            Login
                        </Link>

                        <Link to="/registrar" className="btn btn-success">
                            Registrar
                        </Link>

                        <ThemeButton />
                    </div>

                </div>
            </div>
        </nav>
    )
}

export default NavBar
