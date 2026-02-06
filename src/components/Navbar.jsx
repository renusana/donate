// Navigation section

import { NavLink, Link } from "react-router-dom";
import brandlogo from "../assets/images/brandlogo.webp"; 
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
            <div className="container">

                {/* Brand Logo + Text */}
                <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
                    <img
                        src={brandlogo}
                        alt="CharityCare Logo"
                        width="45"
                        height="45"
                        className="rounded-circle"
                    />
                    <span className="fw-bold fst-italic">CharityCare</span>
                </Link>

                {/* Hamburger Button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Nav Links */}
                <div className="collapse navbar-collapse" id="mainNavbar">
                    <ul className="navbar-nav ms-auto align-items-lg-center">
                        <li className="nav-item">
                            <NavLink
                                to="/"
                                end
                                className={({ isActive }) =>
                                    isActive ? "nav-link active-link text-white" : "nav-link"
                                }
                            >
                                Home
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/about"
                                className={({ isActive }) =>
                                    isActive ? "nav-link active-link text-white" : "nav-link"
                                }
                            >
                                About
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/causes"
                                className={({ isActive }) =>
                                    isActive ? "nav-link active-link text-white" : "nav-link"
                                }
                            >
                                Causes
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/contact"
                                className={({ isActive }) =>
                                    isActive ? "nav-link active-link text-white" : "nav-link"
                                }
                            >
                                Contact
                            </NavLink>
                        </li>

                        <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                            <Link className="btn btn-outline-warning fw-semibold" to="/donate">
                                Donate
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

