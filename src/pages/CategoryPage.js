import React from 'react'
import { useParams, Link } from 'react-router-dom'

const categories = {
  'electronics-gadgets': {
    title: 'Electronics & Gadgets',
    image: '/img/carousel-1.jpg',
    brief: 'Discover the latest electronics, gadgets, and accessories for your digital lifestyle. From smartphones and wearables to smart home devices, we curate top brands and the best deals.',
    details: [
      'Smartphones & Accessories',
      'Wearables & Smartwatches',
      'Audio & Headphones',
      'Smart Home Devices',
    ],
  },
  'fashion-apparel': {
    title: 'Fashion & Apparel',
    image: '/img/team-1.jpg',
    brief: 'Explore trendy clothing, shoes, and accessories for men, women, and kids. Our collections include seasonal trends, wardrobe essentials, and designer picks.',
    details: [
      'Men & Women Clothing',
      'Shoes & Footwear',
      'Accessories & Jewelry',
      'Kids Fashion',
    ],
  },
  'home-kitchen': {
    title: 'Home & Kitchen',
    image: '/img/feature.jpg',
    brief: 'Upgrade your living space with quality home appliances, decor, and kitchen essentials. We offer practical, durable, and stylish items for every room.',
    details: [
      'Kitchen Appliances',
      'Home Decor',
      'Storage & Organization',
      'Bedding & Bath',
    ],
  },
  'food-court': {
    title: 'Food Court & Restaurant Solutions',
    image: '/img/testimonial.jpg',
    brief: 'Get your restaurant online quickly with order management, multi-branch support, and local delivery integrations. Perfect for cloud kitchens and restaurant chains.',
    details: [
      'Online Ordering System',
      'Delivery & Logistics Integration',
      'Multiple Outlets Management',
      'Menu & Promotions Management',
    ],
  },
  'beauty-cosmetic': {
    title: 'Beauty & Cosmetic',
    image: '/img/about-1.jpg',
    brief: 'Cosmetize your beauty store with solutions to scale sales — modular storefronts, inventory, and hyperlocal delivery partnerships.',
    details: [
      'Skin & Hair Care',
      'Makeup & Tools',
      'Fragrances',
      'Beauty Accessories',
    ],
  },
}

export default function CategoryPage() {
  const { slug } = useParams()
  const cat = categories[slug]

  if (!cat) {
    return (
      <div className="container my-5">
        <h1>Category not found</h1>
        <p>We couldn’t find the category you were looking for.</p>
        <p>
          <Link to="/">Back to Home</Link>
        </p>
      </div>
    )
  }

  return (
    <div className="container my-5">
      <div className="row g-4">
        <div className="col-md-5">
          <img src={cat.image} alt={cat.title} className="img-fluid rounded" />
        </div>
        <div className="col-md-7">
          <h1>{cat.title}</h1>
          <p className="lead">{cat.brief}</p>
          <h5>What we offer</h5>
          <ul>
            {cat.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p>
            Interested in launching a store in this category? <Link to="/contact-us">Contact our sales team</Link> to get started with a tailored solution.
          </p>
        </div>
      </div>
    </div>
  )
}
