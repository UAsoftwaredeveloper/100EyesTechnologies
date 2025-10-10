import React from 'react'
import { Link } from 'react-router-dom'

export default function Sitemap(){
    return (
        <div className="container my-5">
            <h1>Site Map</h1>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="about-us">About Us</Link></li>
                <li><Link to="service">Our Services</Link></li>
                <li><Link to="blogs">Blogs</Link></li>
                <li><Link to="contact-us">Contact Us</Link></li>
                <li><Link to="call-us">Call Us</Link></li>
                <li><Link to="privacy">Privacy Policy</Link></li>
                <li><Link to="terms">Terms & Conditions</Link></li>
            </ul>
        </div>
    )
}
