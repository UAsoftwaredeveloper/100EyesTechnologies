import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const featureCards = [
  {
    title: 'Multi-Store & RBAC',
    description:
      'Brand owners can manage multiple stores from one dashboard with role-based access for owners, managers, cashiers, store-wise ledgers, and seamless stock transfers.',
  },
  {
    title: 'Fast Barcode & Camera Scan',
    description:
      'Scan with USB/Bluetooth barcode scanners or the mobile camera. Quick-Scan stock adjustments, multi-barcode SKUs, and scan-to-edit workflows keep billing fast.',
  },
  {
    title: 'Batch, Expiry & Damage Control',
    description:
      'Track FEFO batches, expiry alerts, and damage or waste write-offs to reduce stock loss and improve inventory accuracy across every branch.',
  },
  {
    title: 'Returns & Cross-Store Offers',
    description:
      'Handle damaged or restock returns with GST reversal, and migrate offers across stores in one click to keep pricing and promotions consistent.',
  },
  {
    title: '100% Indian GST Engine',
    description:
      'Built for Indian tax compliance with 0%–28% slabs plus cess, smart CGST/SGST vs IGST logic, thermal and A4 invoice printing, and GSTR-1 HSN CSV exports.',
  },
  {
    title: 'Analytics, P&L & Admin CRM',
    description:
      'Monitor day, month, category, and top-product performance with net profit P&L views, bulk CSV import tools, CRM records, and support ticket management.',
  },
];

const pricingPlans = [
  {
    name: 'Starter',
    price: '₹799/mo',
    stores: '2 stores',
    features: ['Basic billing', 'Inventory tracking', 'GST invoicing', 'Email support'],
  },
  {
    name: 'Growth',
    price: '₹1,499/mo',
    stores: '10 stores',
    features: ['Everything in Starter', 'Multi-store controls', 'Advanced analytics', 'Priority support'],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: '₹3,999/mo',
    stores: '100 stores',
    features: ['Everything in Growth', 'Custom workflows', 'CRM & support tickets', 'Dedicated onboarding'],
  },
];

export default function RetailPosPage() {
  return (
    <>
      <SEO
        title="Multi-Tenant Retail POS & Indian GST Billing System"
        description="Multi-store retail POS with GST billing, barcode scanning, inventory controls, returns, analytics, and a 14-day free trial for Indian brands."
        keywords="retail pos india, retail billing software, gst billing, multi-store pos, barcode inventory, retail crm"
      />

      <div className="container-fluid py-5" style={{ background: 'linear-gradient(180deg, #f8fafe 0%, #ffffff 100%)' }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7 wow fadeIn" data-wow-delay="0.1s">
              <span className="badge bg-primary rounded-pill px-3 py-2 mb-3">Retail POS for growing Indian brands</span>
              <h1 className="display-5 fw-bold mb-4">Multi-Tenant Retail POS & Indian GST Billing System</h1>
              <p className="lead text-secondary mb-4">
                Centralize billing, stock control, GST compliance, and store analytics in one fast, reliable operating system designed for multi-store retail operations.
              </p>
              <div className="d-flex flex-wrap gap-3 mb-4">
                <a
                  className="btn btn-primary btn-lg px-4"
                  href="https://retailpos-4zvj.onrender.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start 14-Day Free Trial
                </a>
                <Link to="/blog/retail-pos-guide" className="btn btn-outline-primary btn-lg px-4">
                  Read Product Guide
                </Link>
              </div>
              <ul className="list-unstyled mb-0">
                <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2" />Multi-store control from a single owner dashboard</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2" />Smart GST invoicing for Indian tax rules</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2" />Built-in barcode scanning and expiry monitoring</li>
              </ul>
            </div>
            <div className="col-lg-5 wow fadeIn" data-wow-delay="0.3s">
              <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                <div className="card-body p-4 p-lg-5">
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <span className="badge bg-success rounded-pill">Live multi-store view</span>
                    <span className="text-muted small">14-day free trial</span>
                  </div>
                  <div className="mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <strong>Store performance</strong>
                      <span className="text-success fw-bold">+18.4%</span>
                    </div>
                    <div className="progress" style={{ height: '10px' }}>
                      <div className="progress-bar bg-primary" style={{ width: '82%' }} />
                    </div>
                  </div>
                  <div className="row g-3">
                    <div className="col-6">
                      <div className="bg-light rounded-3 p-3 h-100">
                        <small className="text-muted d-block">Today sales</small>
                        <strong className="fs-4">₹84,200</strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="bg-light rounded-3 p-3 h-100">
                        <small className="text-muted d-block">Gross profit</small>
                        <strong className="fs-4">26.8%</strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="bg-light rounded-3 p-3 h-100">
                        <small className="text-muted d-block">Open invoices</small>
                        <strong className="fs-4">24</strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="bg-light rounded-3 p-3 h-100">
                        <small className="text-muted d-block">Expiry alerts</small>
                        <strong className="fs-4">3</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold mb-3">Everything your retail network needs to run faster</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: '760px' }}>
            Eliminate delays between billing, stock movement, returns, GST filing, and owner reporting with one command center optimized for multi-branch operations.
          </p>
        </div>

        <div className="row g-4">
          {featureCards.map((feature) => (
            <div className="col-md-6 col-xl-4 wow fadeIn" data-wow-delay="0.1s" key={feature.title}>
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4">
                <div className="icon-box-primary mb-3">
                  <i className="bi bi-check2-square text-dark" />
                </div>
                <h3 className="h5 fw-bold mb-3">{feature.title}</h3>
                <p className="text-secondary mb-0">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-fluid py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold mb-3">Simple, transparent pricing</h2>
            <p className="text-secondary">Choose the plan that matches your retail footprint and scale.</p>
          </div>

          <div className="row g-4 justify-content-center">
            {pricingPlans.map((plan) => (
              <div className="col-md-6 col-lg-4" key={plan.name}>
                <div className={`card h-100 border-0 shadow-sm rounded-4 p-4 ${plan.featured ? 'bg-primary text-white' : 'bg-white'}`}>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h3 className={`h4 fw-bold mb-0 ${plan.featured ? 'text-white' : 'text-dark'}`}>{plan.name}</h3>
                    {plan.featured && <span className="badge bg-white text-primary">Popular</span>}
                  </div>
                  <div className="mb-3">
                    <span className={`display-6 fw-bold ${plan.featured ? 'text-white' : 'text-dark'}`}>{plan.price}</span>
                    <div className={plan.featured ? 'text-white-50' : 'text-muted'}>{plan.stores}</div>
                  </div>
                  <ul className={`list-unstyled ${plan.featured ? 'text-white-50' : 'text-secondary'} mb-4`}>
                    {plan.features.map((feature) => (
                      <li key={feature} className="mb-2">
                        <i className={`bi bi-check-circle${plan.featured ? '-fill' : ''} me-2`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    className={`btn w-100 ${plan.featured ? 'btn-light text-primary' : 'btn-primary'}`}
                    href="https://retailpos-4zvj.onrender.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Start 14-Day Free Trial
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
