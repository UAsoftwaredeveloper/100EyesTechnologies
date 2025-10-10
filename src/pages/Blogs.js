import React from 'react'

export default function Blogs(){
    return (
        <div className="container my-5">
            <h1>Blogs</h1>
            <p>Welcome to our blog. Here you'll find articles on software development, cloud, and product design.</p>
            <div className="row">
                <div className="col-md-6">
                    <div className="card mb-3">
                        <img src="/img/carousel-1.jpg" className="card-img-top" alt="blog1" />
                        <div className="card-body">
                            <h5 className="card-title">Building Scalable Web Apps</h5>
                            <p className="card-text">Short summary of the article with a call to action to read more.</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="card mb-3">
                        <img src="/img/carousel-2.jpg" className="card-img-top" alt="blog2" />
                        <div className="card-body">
                            <h5 className="card-title">Designing for Performance</h5>
                            <p className="card-text">Short summary of the article with a call to action to read more.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
