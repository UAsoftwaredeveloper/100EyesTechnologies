import React from 'react'
import { Link } from 'react-router-dom'

export default function Top() {
    return (
        <>
            {/* Topbar Start - Logo + Ticker + Socials */}
            <div className="container-fluid py-2 bg-light site-topbar">
                <div className="container">
                    <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center">
                            <Link to="/" className="d-flex align-items-center text-decoration-none">
                                <img src="/img/logo.png" alt="100Eyes" style={{ width: 200 }} />
                                
                            </Link>
                               <div className="ms-2">
                                    <div className="fw-bold fs-2">100Eyes Technologies Pvt Ltd</div>
                                    <small className="text-muted">Digital Solutions</small>
                                </div>
                           
                            
                        </div>
                        <div className="d-flex align-items-center">
                            <Link className="me-3 text-dark" to="/" aria-label="facebook"><i className="fab fa-facebook-f" /></Link>
                            <Link className="me-3 text-dark" to="/" aria-label="twitter"><i className="fab fa-twitter" /></Link>
                            <Link className="me-3 text-dark" to="/" aria-label="linkedin"><i className="fab fa-linkedin-in" /></Link>
                            <Link className="text-dark" to="/" aria-label="instagram"><i className="fab fa-instagram" /></Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
