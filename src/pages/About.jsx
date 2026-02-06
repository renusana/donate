// about page

import aboutbanner from "../assets/images/aboutbanner.avif";
import events1 from "../assets/images/events1.avif";
import events2 from "../assets/images/events2.jpg";
import events3 from "../assets/images/events3.jpg";
import events4 from "../assets/images/events4.png";
import events5 from "../assets/images/events5.webp";
import events6 from "../assets/images/events6.avif";

export default function About() {
    return (
        <>
            {/* Banner Section */}
            <div
                className="w-100 d-flex align-items-center justify-content-center text-white"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
                        url(${aboutbanner})
                    `,
                    height: "60vh",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <h1 className="fw-bold text-decoration-underline">About CharityCare</h1>
            </div>

            {/* Gallery Section */}
            <div className="container py-5">
                <div className="text-center mb-4">
                    <h2 className="fw-bold">Our Charity Events</h2>
                    <p className="text-muted">
                        Moments from our education, food, and healthcare initiatives
                    </p>
                </div>

                {/* Masonry Grid */}
                <div className="row" data-masonry='{"percentPosition": true }'>
                    {[events1, events2, events3, events4, events5, events6].map((img, index) => (
                        <div className="col-sm-6 col-lg-4 mb-4" key={index}>
                            <img
                                src={img}
                                alt="Charity Event"
                                className="img-fluid rounded shadow-sm"
                                style={{
                                    width: "100%",
                                    height: "250px",
                                    objectFit: "cover",
                                }}
                            />

                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
