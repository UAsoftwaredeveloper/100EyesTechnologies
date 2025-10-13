import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
    const [apptName, setApptName] = useState('')
    const [apptEmail, setApptEmail] = useState('')
    const [apptMobile, setApptMobile] = useState('')
    const [apptService, setApptService] = useState('E-Commerce Solution')
    const [apptMessage, setApptMessage] = useState('')
    const [apptConsent, setApptConsent] = useState(false)

    function handleAppointmentSubmit(e) {
        e.preventDefault()
        if (!apptConsent) {
            alert('Please read and accept the Privacy Policy and Terms & Conditions before submitting.')
            return
        }

        const to = '100eyestechnologies@gmail.com'
        const subject = `Appointment request from ${apptName || apptEmail}`
        const body = `Name: ${apptName}\nEmail: ${apptEmail}\nMobile: ${apptMobile}\nService: ${apptService}\n\nMessage:\n${apptMessage}`
        const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        window.location.href = mailto
    }

    return (
        <>
            <div>

                {/* About Start */}
                <div className="container-fluid py-5">
                    <div className="container">
                        <div className="row g-5">
                            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
                                <div className="row g-0">
                                    <div className="col-6">
                                        <img className="img-fluid" src="img/about-1.jpg" />
                                    </div>
                                    <div className="col-6">
                                        <img className="img-fluid" src="img/about-2.jpg" />
                                    </div>
                                    <div className="col-6">
                                        <img className="img-fluid" src="img/about-3.jpg" />
                                    </div>
                                    <div className="col-6">
                                        <div className="bg-primary w-100 h-100 mt-n5 ms-n5 d-flex flex-column align-items-center justify-content-center">
                                            <div className="icon-box-light">
                                                <i className="bi bi-award text-dark" />
                                            </div>
                                            <h1 className="display-1 text-white mb-0" data-toggle="counter-up">25</h1>
                                            <small className="fs-5 text-white">Years Experience</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                                <h1 className="display-6 mb-4">Trusted Lab Experts and Latest Lab Technologies</h1>
                                <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue, iaculis id elit eget, ultrices pulvinar tortor. Quisque vel lorem porttitor, malesuada arcu quis, fringilla risus. Pellentesque eu consequat augue.</p>
                                <div className="row g-4 g-sm-5 justify-content-center">
                                    <div className="col-sm-6">
                                        <div className="about-fact btn-square flex-column rounded-circle bg-primary ms-sm-auto">
                                            <p className="text-white mb-0">Awards Winning</p>
                                            <h1 className="text-white mb-0" data-toggle="counter-up">9999</h1>
                                        </div>
                                    </div>
                                    <div className="col-sm-6 text-start">
                                        <div className="about-fact btn-square flex-column rounded-circle bg-secondary me-sm-auto">
                                            <p className="text-white mb-0">Complete Cases</p>
                                            <h1 className="text-white mb-0" data-toggle="counter-up">9999</h1>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="about-fact mt-n130 btn-square flex-column rounded-circle bg-dark mx-sm-auto">
                                            <p className="text-white mb-0">Happy Clients</p>
                                            <h1 className="text-white mb-0" data-toggle="counter-up">9999</h1>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* About End */}
                {/* Features Start */}
                <div className="container-fluid py-5">
                    <div className="container">
                        <div className="row g-0 feature-row">
                            <div className="col-md-6 col-lg-3 wow fadeIn" data-wow-delay="0.1s">
                                <div className="feature-item border h-100 p-5">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-award text-dark" />
                                    </div>
                                    <h5 className="mb-3">Award Winning</h5>
                                    <p className="mb-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.</p>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-3 wow fadeIn" data-wow-delay="0.3s">
                                <div className="feature-item border h-100 p-5">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-people text-dark" />
                                    </div>
                                    <h5 className="mb-3">Expet Doctors</h5>
                                    <p className="mb-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.</p>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-3 wow fadeIn" data-wow-delay="0.5s">
                                <div className="feature-item border h-100 p-5">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-cash-coin text-dark" />
                                    </div>
                                    <h5 className="mb-3">Fair Prices</h5>
                                    <p className="mb-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.</p>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-3 wow fadeIn" data-wow-delay="0.7s">
                                <div className="feature-item border h-100 p-5">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-headphones text-dark" />
                                    </div>
                                    <h5 className="mb-3">24/7 Support</h5>
                                    <p className="mb-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Features End */}
                {/* Features Start */}
                <div className="container-fluid feature mt-5 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="container">
                        <div className="row g-0">
                            <div className="col-lg-6 pt-lg-5">
                                <div className="bg-white p-5 mt-lg-5">
                                    <h1 className="display-6 mb-4 wow fadeIn" data-wow-delay="0.3s">The Best Medical Test &amp; Laboratory Solution</h1>
                                    <p className="mb-4 wow fadeIn" data-wow-delay="0.4s">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue, iaculis id elit eget, ultrices pulvinar tortor. Quisque vel lorem porttitor, malesuada arcu quis, fringilla risus. Pellentesque eu consequat augue.</p>
                                    <div className="row g-5 pt-2 mb-5">
                                        <div className="col-sm-6 wow fadeIn" data-wow-delay="0.3s">
                                            <div className="icon-box-primary mb-4">
                                                <i className="bi bi-person-plus text-dark" />
                                            </div>
                                            <h5 className="mb-3">Experience Doctors</h5>
                                            <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>
                                        </div>
                                        <div className="col-sm-6 wow fadeIn" data-wow-delay="0.4s">
                                            <div className="icon-box-primary mb-4">
                                                <i className="bi bi-check-all text-dark" />
                                            </div>
                                            <h5 className="mb-3">Advanced Microscopy</h5>
                                            <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>
                                        </div>
                                    </div>
                                    <a className="btn btn-primary py-3 px-5 wow fadeIn" data-wow-delay="0.5s" href>Explore More</a>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="row h-100 align-items-end">
                                    <div className="col-12 wow fadeIn" data-wow-delay="0.3s">
                                        <div className="d-flex align-items-center justify-content-center" style={{ minHeight: 300 }}>
                                            <button type="button" className="btn-play" data-bs-toggle="modal" data-src="https://www.youtube.com/embed/DWRcNpR6Kdc" data-bs-target="#videoModal">
                                                <span />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="bg-primary p-5">
                                            <div className="experience mb-4 wow fadeIn" data-wow-delay="0.3s">
                                                <div className="d-flex justify-content-between mb-2">
                                                    <span className="text-white">Sample Preparation</span>
                                                    <span className="text-white">90%</span>
                                                </div>
                                                <div className="progress">
                                                    <div className="progress-bar bg-dark" role="progressbar" aria-valuenow={90} aria-valuemin={0} aria-valuemax={100} />
                                                </div>
                                            </div>
                                            <div className="experience mb-4 wow fadeIn" data-wow-delay="0.4s">
                                                <div className="d-flex justify-content-between mb-2">
                                                    <span className="text-white">Result Accuracy</span>
                                                    <span className="text-white">95%</span>
                                                </div>
                                                <div className="progress">
                                                    <div className="progress-bar bg-dark" role="progressbar" aria-valuenow={95} aria-valuemin={0} aria-valuemax={100} />
                                                </div>
                                            </div>
                                            <div className="experience mb-0 wow fadeIn" data-wow-delay="0.5s">
                                                <div className="d-flex justify-content-between mb-2">
                                                    <span className="text-white">Lab Equipments</span>
                                                    <span className="text-white">90%</span>
                                                </div>
                                                <div className="progress">
                                                    <div className="progress-bar bg-dark" role="progressbar" aria-valuenow={90} aria-valuemin={0} aria-valuemax={100} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Features End */}
                {/* Video Modal Start */}
                <div className="modal modal-video fade" id="videoModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div className="modal-dialog">
                        <div className="modal-content rounded-0">
                            <div className="modal-header">
                                <h3 className="modal-title" id="exampleModalLabel">Youtube Video</h3>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                            </div>
                            <div className="modal-body">
                                {/* 16:9 aspect ratio */}
                                <div className="ratio ratio-16x9">
                                    <iframe className="embed-responsive-item" src id="video" allowFullScreen allowscriptaccess="always" allow="autoplay" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Video Modal End */}
                {/* Service Start */}
                <div className="container-fluid container-service py-5">
                    <div className="container pt-5">
                        <div className="text-center mx-auto wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: 600 }}>
                            <h1 className="display-6 mb-3">Reliable &amp; High-Quality SAAS Engineering Service</h1>
                            <p className="mb-5">Delivering software solutions you can trust, built with precision and performance.
                                High-quality engineering that turns ideas into scalable, reliable products.</p>
                        </div>
                        <div className="row g-4">
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                                <div className="service-item">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-heart-pulse text-dark" />
                                    </div>
                                    <h5 className="mb-3">E-Commerce development</h5>
                                    <p className="mb-4">Empowering businesses of all sizes with e-commerce platforms that scale seamlessly.
From startups to enterprises, we deliver solutions that convert clicks into customers</p>
                                    <Link className="btn btn-light px-3" to="ecommerce">Read More<i className="bi bi-chevron-double-right ms-1" /></Link>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                                <div className="service-item">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-lungs text-dark" />
                                    </div>
                                    <h5 className="mb-3">Microbiology Tests</h5>
                                    <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.</p>
                                    <a className="btn btn-light px-3" href>Read More<i className="bi bi-chevron-double-right ms-1" /></a>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
                                <div className="service-item">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-virus text-dark" />
                                    </div>
                                    <h5 className="mb-3">Biochemistry Tests</h5>
                                    <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.</p>
                                    <a className="btn btn-light px-3" href>Read More<i className="bi bi-chevron-double-right ms-1" /></a>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.7s">
                                <div className="service-item">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-capsule-pill text-dark" />
                                    </div>
                                    <h5 className="mb-3">Histopatology Tests</h5>
                                    <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.</p>
                                    <a className="btn btn-light px-3" href>Read More<i className="bi bi-chevron-double-right ms-1" /></a>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                                <div className="service-item">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-capsule text-dark" />
                                    </div>
                                    <h5 className="mb-3">Urine Tests</h5>
                                    <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.</p>
                                    <a className="btn btn-light px-3" href>Read More<i className="bi bi-chevron-double-right ms-1" /></a>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                                <div className="service-item">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-prescription2 text-dark" />
                                    </div>
                                    <h5 className="mb-3">Blood Tests</h5>
                                    <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.</p>
                                    <a className="btn btn-light px-3" href>Read More<i className="bi bi-chevron-double-right ms-1" /></a>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
                                <div className="service-item">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-clipboard2-pulse text-dark" />
                                    </div>
                                    <h5 className="mb-3">Fever Tests</h5>
                                    <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.</p>
                                    <a className="btn btn-light px-3" href>Read More<i className="bi bi-chevron-double-right ms-1" /></a>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.7s">
                                <div className="service-item">
                                    <div className="icon-box-primary mb-4">
                                        <i className="bi bi-file-medical text-dark" />
                                    </div>
                                    <h5 className="mb-3">Allergy Tests</h5>
                                    <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.</p>
                                    <a className="btn btn-light px-3" href>Read More<i className="bi bi-chevron-double-right ms-1" /></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Service End */}
                {/* Appoinment Start */}
                <div className="container-fluid py-5">
                    <div className="container">
                        <div className="row g-5">
                            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
                                <h1 className="display-6 mb-4">We Ensure You Will Always Get The Best Result</h1>
                                <p>At 100Eyes Technologies, we don’t just deliver projects — we craft outcomes.
Our vision-powered approach ensures innovation, precision, and performance in every line of code.
Because when excellence is the goal, the best result isn’t a promise — it’s our standard.
✨ We Ensure You Will Always Get The Best Result.</p>
                                <p className="mb-4">Every idea deserves the right execution — that’s where 100Eyes Technologies comes in.
We merge creativity, technology, and data-driven strategy to build experiences that perform beyond expectations</p>
                                <div className="d-flex align-items-start wow fadeIn" data-wow-delay="0.3s">
                                    <div className="icon-box-primary">
                                        <i className="bi bi-geo-alt text-dark fs-1" />
                                    </div>
                                    <div className="ms-3">
                                        <h5>Office Address</h5>
                                        <span>392, J BLK, Street 1, Kushak Road 2, Swaroop Nagar, Delhi, India</span>
                                    </div>
                                </div>
                                <hr />
                                <div className="d-flex align-items-start wow fadeIn" data-wow-delay="0.4s">
                                    <div className="icon-box-primary">
                                        <i className="bi bi-clock text-dark fs-1" />
                                    </div>
                                    <div className="ms-3">
                                        <h5>Office Time</h5>
                                        <span>Mon-Sat 10am-10pm, Sun Closed</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.5s">
                                <h2 className="mb-4">Online Appoinment</h2>
                                <form onSubmit={handleAppointmentSubmit} className="row g-3">
                                    <div className="col-sm-6">
                                        <div className="form-floating">
                                            <input value={apptName} onChange={(e) => setApptName(e.target.value)} type="text" className="form-control" id="name" placeholder="Your Name" />
                                            <label htmlFor="name">Your Name</label>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="form-floating">
                                            <input value={apptEmail} onChange={(e) => setApptEmail(e.target.value)} type="email" className="form-control" id="mail" placeholder="Your Email" />
                                            <label htmlFor="mail">Your Email</label>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="form-floating">
                                            <input value={apptMobile} onChange={(e) => setApptMobile(e.target.value)} type="text" className="form-control" id="mobile" placeholder="Your Mobile" />
                                            <label htmlFor="mobile">Your Mobile</label>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="form-floating">
                                            <select value={apptService} onChange={(e) => setApptService(e.target.value)} className="form-select" id="service">
                                                <option>E-Commerce Solution</option>
                                                <option>Enterprise Software & Web Solutions</option>
                                                <option>Travel Technology system</option>
                                                <option>Content Management System</option>
                                                <option>Custom Software/Web Solution</option>
                                                <option>Digital Promotion</option>
                                                <option>Dev Resources</option>
                                            </select>
                                            <label htmlFor="service">Choose A Service</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="form-floating">
                                            <textarea value={apptMessage} onChange={(e) => setApptMessage(e.target.value)} className="form-control" placeholder="Leave a message here" id="message" style={{ height: 130 }} defaultValue={""} />
                                            <label htmlFor="message">Message</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="form-check">
                                            <input checked={apptConsent} onChange={(e) => setApptConsent(e.target.checked)} className="form-check-input" type="checkbox" id="consent" />
                                            <label className="form-check-label" htmlFor="consent">
                                                I have read and agree to the <Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/terms">Terms &amp; Conditions</Link>.
                                            </label>
                                        </div>
                                    </div>
                                    <div className="col-12 text-center">
                                        <button className="btn btn-primary w-100 py-3" type="submit">Submit Now</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Appoinment Start */}
                {/* Team Start */}
                <div className="container-fluid container-team py-5">
                    <div className="container pb-5">
                        <div className="row g-5 align-items-center mb-5">
                            <div className="col-md-6 wow fadeIn" data-wow-delay="0.3s">
                                <img className="img-fluid w-100" src="img/team-1.jpg" alt />
                            </div>
                            <div className="col-md-6 wow fadeIn" data-wow-delay="0.5s">
                                <h1 className="display-6 mb-3">Dr. John Martin</h1>
                                <p className="mb-1">CEO &amp; Founder</p>
                                <p className="mb-5">Labsky, New York, USA</p>
                                <h3 className="mb-3">Biography</h3>
                                <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue, iaculis id elit eget, ultrices pulvinar tortor. Quisque vel lorem porttitor, malesuada arcu quis, fringilla risus. Pellentesque eu consequat augue.</p>
                                <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue, iaculis id elit eget, ultrices pulvinar tortor. Quisque vel lorem porttitor, malesuada arcu quis, fringilla risus. Pellentesque eu consequat augue.</p>
                                <div className="d-flex">
                                    <a className="btn btn-lg-square btn-primary me-2" href><i className="fab fa-facebook-f" /></a>
                                    <a className="btn btn-lg-square btn-primary me-2" href><i className="fab fa-twitter" /></a>
                                    <a className="btn btn-lg-square btn-primary me-2" href><i className="fab fa-linkedin-in" /></a>
                                    <a className="btn btn-lg-square btn-primary me-2" href><i className="fab fa-youtube" /></a>
                                </div>
                            </div>
                        </div>
                        <div className="row g-4">
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                                <div className="team-item">
                                    <div className="position-relative overflow-hidden">
                                        <img className="img-fluid w-100" src="img/team-2.jpg" alt />
                                        <div className="team-social">
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-facebook-f" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-twitter" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-linkedin-in" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-youtube" /></a>
                                        </div>
                                    </div>
                                    <div className="text-center p-4">
                                        <h5 className="mb-1">Alex Robin</h5>
                                        <span>Lab Assistant</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                                <div className="team-item">
                                    <div className="position-relative overflow-hidden">
                                        <img className="img-fluid w-100" src="img/team-3.jpg" alt />
                                        <div className="team-social">
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-facebook-f" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-twitter" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-linkedin-in" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-youtube" /></a>
                                        </div>
                                    </div>
                                    <div className="text-center p-4">
                                        <h5 className="mb-1">Andrew Bon</h5>
                                        <span>Lab Assistant</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
                                <div className="team-item">
                                    <div className="position-relative overflow-hidden">
                                        <img className="img-fluid w-100" src="img/team-4.jpg" alt />
                                        <div className="team-social">
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-facebook-f" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-twitter" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-linkedin-in" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-youtube" /></a>
                                        </div>
                                    </div>
                                    <div className="text-center p-4">
                                        <h5 className="mb-1">Martin Tompson</h5>
                                        <span>Lab Assistant</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.7s">
                                <div className="team-item">
                                    <div className="position-relative overflow-hidden">
                                        <img className="img-fluid w-100" src="img/team-5.jpg" alt />
                                        <div className="team-social">
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-facebook-f" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-twitter" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-linkedin-in" /></a>
                                            <a className="btn btn-square btn-light mx-1" href><i className="fab fa-youtube" /></a>
                                        </div>
                                    </div>
                                    <div className="text-center p-4">
                                        <h5 className="mb-1">Clarabelle Samber</h5>
                                        <span>Lab Assistant</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Team End */}
                {/* Testimonial Start */}
                <div className="container-fluid testimonial py-5">
                    <div className="container pt-5">
                        <div className="row gy-5 gx-0">
                            <div className="col-lg-6 pe-lg-5 wow fadeIn" data-wow-delay="0.3s">
                                <h1 className="display-6 text-white mb-4">What Clients Say About Our Lab Services!</h1>
                                <p className="text-white mb-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue, iaculis id elit eget, ultrices pulvinar tortor.</p>
                                <a href className="btn btn-primary py-3 px-5">More Testimonials</a>
                            </div>
                            <div className="col-lg-6 mb-n5 wow fadeIn" data-wow-delay="0.5s">
                                <div className="bg-white p-5">
                                    <div className="owl-carousel testimonial-carousel wow fadeIn" data-wow-delay="0.1s">
                                        <div className="testimonial-item">
                                            <div className="icon-box-primary mb-4">
                                                <i className="bi bi-chat-left-quote text-dark" />
                                            </div>
                                            <p className="fs-5 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue, iaculis id elit eget, ultrices pulvinar tortor. Quisque vel lorem porttitor, malesuada arcu quis, fringilla risus. Pellentesque eu consequat augue.</p>
                                            <div className="d-flex align-items-center">
                                                <img className="flex-shrink-0" src="img/testimonial-1.jpg" alt />
                                                <div className="ps-3">
                                                    <h5 className="mb-1">Client Name</h5>
                                                    <span className="text-primary">Profession</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="testimonial-item">
                                            <div className="icon-box-primary mb-4">
                                                <i className="bi bi-chat-left-quote text-dark" />
                                            </div>
                                            <p className="fs-5 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue, iaculis id elit eget, ultrices pulvinar tortor. Quisque vel lorem porttitor, malesuada arcu quis, fringilla risus. Pellentesque eu consequat augue.</p>
                                            <div className="d-flex align-items-center">
                                                <img className="flex-shrink-0" src="img/testimonial-2.jpg" alt />
                                                <div className="ps-3">
                                                    <h5 className="mb-1">Client Name</h5>
                                                    <span className="text-primary">Profession</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Testimonial End */}
            </div>

        </>
    )
}
