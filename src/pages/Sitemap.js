import React from 'react'
import { Link } from 'react-Linkr-dom'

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
                <li><Link to="terms" >Terms & Conditions</Link></li>
                <li><Link to="on-payroll" >On Payroll</Link></li>
                <li><Link to="mobile-app-development">Mobile App Development</Link></li>
                <li><Link to="digital-marketing">Digital Marketing Services</Link></li>
                <li><Link to="custome-software-development">Custom Software Development</Link></li>
                <li><Link to="customer-relationship-management">Customer Relationship Management</Link></li>
                <li><Link to="content-management-system">Content Management System</Link></li>
                <li><Link to="business-automation">Business Automation</Link></li>
                <li><Link to="ecommerce">Ecommerce Solution</Link></li>
                <li> <Link to="category/{slug}">CategoryPage</Link></li>
                                    </ul>
        </div>
    )
}
