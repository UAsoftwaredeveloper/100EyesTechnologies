import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('E-Commerce Solution')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!consent) {
      alert('Please read and accept the Privacy Policy and Terms & Conditions before submitting.')
      return
    }
    const to = '100eyestechnologies@gmail.com'
    const subject = `Contact from ${name || email}`
  const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\nMessage:\n${message}`
    const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="mb-4">Contact Us</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Your Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} type="text" className="form-control" />
            </div>
            <div className="mb-3">
              <label className="form-label">Service</label>
              <select value={service} onChange={(e) => setService(e.target.value)} className="form-select">
                <option>E-Commerce Solution</option>
                <option>Enterprise Software & Web Solutions</option>
                <option>Travel Technology system</option>
                <option>Content Management System</option>
                <option>Custom Software/Web Solution</option>
                <option>Digital Promotion</option>
                <option>Dev Resources</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="form-control" rows={6} required />
            </div>
            <div className="mb-3 form-check">
              <input checked={consent} onChange={(e) => setConsent(e.target.checked)} type="checkbox" className="form-check-input" id="consentContact" />
              <label className="form-check-label" htmlFor="consentContact">I have read and agree to the <Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/terms">Terms &amp; Conditions</Link>.</label>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  )
}
