import React from 'react'
import { Link } from 'react-router-dom'

export default function Menu() {
    return (
        <>
            {/* Navbar Start */}
            <div className="container-fluid mt-4 py-3 bg-white shadow-sm">
                <div className="container">
                    <nav className="navbar navbar-expand-lg navbar-light bg-white py-lg-0 px-lg-3 site-navbar sticky-top">
                        <Link to="index" className="navbar-brand d-lg-none">
                            <h1 className="text-primary m-0">Lab<span className="text-dark">sky</span></h1>
                        </Link>
                        <button type="button" className="navbar-toggler me-0" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                            <span className="navbar-toggler-icon" />
                        </button>
                        <div className="collapse navbar-collapse" id="navbarCollapse">
                            <div className="navbar-nav">
                                <Link to="/" className="nav-item nav-link">Home</Link>
                                <Link to="about-us" className="nav-item nav-link">About Us</Link>
                                <Link to="service" className="nav-item nav-link">Our Services</Link>
                                <Link to="blogs" className="nav-item nav-link">Blogs</Link>
                                <Link to="contact-us" className="nav-item nav-link">Contact Us</Link>
                                <Link to="call-us" className="nav-item nav-link">Call Us</Link>
                            </div>
                            <div className="ms-auto d-none d-lg-flex">
                                <Link className="btn btn-sm-square btn-primary ms-2" to="/"><i className="fab fa-facebook-f" /></Link>
                                <Link className="btn btn-sm-square btn-primary ms-2" to="/"><i className="fab fa-twitter" /></Link>
                                <Link className="btn btn-sm-square btn-primary ms-2" to="/"><i className="fab fa-linkedin-in" /></Link>
                                <Link className="btn btn-sm-square btn-primary ms-2" to="/"><i className="fab fa-instagram" /></Link>
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
            {/* Navbar End */}

        </>
    )
}
