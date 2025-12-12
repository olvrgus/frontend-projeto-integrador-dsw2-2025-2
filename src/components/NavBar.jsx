import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeButton from './ThemeButton'
import './NavBar.css'

const NavBar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-custom shadow-sm">
            <div className="container-fluid">

                <Link className='navbar-brand brand-title' to="/">Doom's Disk</Link>

                <button 
                    className="navbar-toggler" 
                    type="button"
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarSupportedContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">

                    {/* LINKS CENTRAIS */}
                    <ul className="navbar-nav mx-auto gap-3">
                        <li className="nav-item">
                            <NavLink className="nav-link nav-link-custom" to="/discos">Discos</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link nav-link-custom" to="/sobre">Sobre</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link nav-link-custom" to="/contato">Contato</NavLink>
                        </li>
                    </ul>

                    {/* LOGIN / REGISTRAR / TEMA */}
                    <div className="d-flex align-items-center gap-3">

                        <Link to="/login" className="btn btn-outline-light btn-sm px-3">
                            Login
                        </Link>

                        <Link to="/registrar" className="btn btn-success btn-sm px-3">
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
