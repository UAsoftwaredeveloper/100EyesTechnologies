import React from 'react';
import { Link } from 'react-router-dom';

// SEO-friendly URL helper
const toSeoFriendly = (str) =>
    str
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

// Example e-commerce categories
const categories = [
    { key: 'electronics-gadgets', name: 'Electronics & Gadgets', description: 'Discover the latest electronics, gadgets, and accessories for your digital lifestyle. Offerings include smartphones, wearables, audio devices, and smart home gadgets.' },
    { key: 'fashion-apparel', name: 'Fashion & Apparel', description: 'Explore trendy clothing, shoes, and accessories for men, women, and kids. Seasonal collections, essentials, and curated designer picks.' },
    { key: 'home-kitchen', name: 'Home & Kitchen', description: 'Upgrade your living space with quality home appliances, decor, and kitchen essentials. From cookware to smart appliances, find items to make life easier.' },
    { key: 'food-court', name: 'Food Court', description: 'Get your restaurant online with ordering, local delivery, and multi-branch management. Supports menus, promotions, and POS integrations.' },
    { key: 'beauty-cosmetic', name: 'Beauty & Cosmetic', description: 'Scale your beauty store with modular storefronts, inventory management, and hyperlocal delivery integrations.' },
];



const ECommerce = () => (
    <div>
        <h1>E-Commerce Categories</h1>
        <p>
            Welcome to our e-commerce platform, your one-stop destination for a wide range of products. Browse through our curated categories to find the best deals and latest trends in electronics, fashion, and home essentials. Enjoy a seamless shopping experience with secure checkout and fast delivery.
        </p>
        <div className="row g-4">
            {categories.map((cat) => (
                <div className="col-md-6" key={cat.key}>
                    <div className="card h-100">
                        <div className="card-body">
                            <h3><Link to={`/category/${cat.key}`}>{cat.name}</Link></h3>
                            <p>{cat.description}</p>
                            <Link to={`/category/${cat.key}`} className="btn btn-primary">Explore {cat.name}</Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default ECommerce;