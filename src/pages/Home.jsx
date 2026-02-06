// Home page

import { Link } from "react-router-dom";
import charityimg from "../assets/images/charityimg.png";
import profile1 from "../assets/images/profile1.avif";
import profile2 from "../assets/images/profile2.jpg";
import profile3 from "../assets/images/profile3.png";


export default function Home() {
    return (
        <>
            {/* HERO SECTION */}
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="row align-items-center">

                        {/* Left Image */}
                        <div className="col-md-6 mb-4 mb-md-0">
                            <img
                                src={charityimg}
                                alt="Charity Hero"
                                className="img-fluid rounded-4 shadow"
                            />
                        </div>

                        {/* Right Content */}
                        <div className="col-md-6 text-md-start text-center">
                            <h1 className="fw-bold mb-3">
                                Together We Can Make a Difference
                            </h1>
                            <p className="lead mb-4">
                                Support meaningful causes and help improve lives
                                through transparent and trusted donations.
                            </p>

                            <Link to="/causes" className="btn btn-success btn-lg me-3">
                                View Causes
                            </Link>
                            <Link to="/donate" className="btn btn-outline-success btn-lg">
                                Donate Now
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHY DONATE SECTION */}
            <section className="py-5">
                <div className="container text-center">
                    <h2 className="mb-4 text-decoration-underline">Why Donate With Us?</h2>

                    <div className="row">
                        <div className="col-md-4 mb-4">
                            <div className="p-4 shadow-sm rounded-4 h-100">
                                <h5 className="fw-semibold">Trusted Causes</h5>
                                <p>
                                    All causes are verified to ensure your donation
                                    reaches the right people.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4 mb-4">
                            <div className="p-4 shadow-sm rounded-4 h-100">
                                <h5 className="fw-semibold">Transparent Impact</h5>
                                <p>
                                    Track where your money goes with real-time
                                    progress updates.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4 mb-4">
                            <div className="p-4 shadow-sm rounded-4 h-100">
                                <h5 className="fw-semibold">Secure Donations</h5>
                                <p>
                                    Your transactions are protected with secure
                                    payment processing.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* IMPACT STATS / CTA */}
            <section className="py-5 bg-success text-white">
                <div className="container text-center">
                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <h2 className="fw-bold">10,000+</h2>
                            <p>Lives Impacted</p>
                        </div>

                        <div className="col-md-4 mb-3">
                            <h2 className="fw-bold">₹50L+</h2>
                            <p>Funds Raised</p>
                        </div>

                        <div className="col-md-4 mb-3">
                            <h2 className="fw-bold">100+</h2>
                            <p>Active Causes</p>
                        </div>
                    </div>

                    <Link to="/donate" className="btn btn-warning btn-lg mt-4">
                        Donate Now
                    </Link>
                </div>
            </section>

            {/* TESTIMONIALS SECTION */}
            <section className="py-5 bg-white">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold text-decoration-underline">What Our Donors Say</h2>
                        <p className="text-muted">
                            Real stories from people who chose to make a difference
                        </p>
                    </div>

                    <div className="row">
                        {/* Testimonial 1 */}
                        <div className="col-md-4 mb-4">
                            <div className="card h-100 shadow-sm border-0">
                                <div className="card-body text-center">
                                    <img
                                        src={profile1}
                                        alt="User"
                                        className="rounded-circle mb-3"
                                        width="80"
                                        height="80"
                                    />
                                    <p className="fst-italic">
                                        “CharityCare made it easy to donate and track
                                        exactly where my contribution went.”
                                    </p>
                                    <h6 className="fw-bold mb-0">Anita Sharma</h6>
                                    <small className="text-muted">Donor</small>
                                </div>
                            </div>
                        </div>

                        {/* Testimonial 2 */}
                        <div className="col-md-4 mb-4">
                            <div className="card h-100 shadow-sm border-0">
                                <div className="card-body text-center">
                                    <img
                                        src={profile2}
                                        alt="User"
                                        className="rounded-circle mb-3"
                                        width="80"
                                        height="80"
                                    />
                                    <p className="fst-italic">
                                        “I love the transparency. The progress updates
                                        give confidence that donations truly help.”
                                    </p>
                                    <h6 className="fw-bold mb-0">Rahul Verma</h6>
                                    <small className="text-muted">Volunteer</small>
                                </div>
                            </div>
                        </div>

                        {/* Testimonial 3 */}
                        <div className="col-md-4 mb-4">
                            <div className="card h-100 shadow-sm border-0">
                                <div className="card-body text-center">
                                    <img
                                        src={profile3}
                                        alt="User"
                                        className="rounded-circle mb-3"
                                        width="80"
                                        height="80"
                                    />
                                    <p className="fst-italic">
                                        “Supporting education causes here has been
                                        incredibly rewarding. Highly recommended!”
                                    </p>
                                    <h6 className="fw-bold mb-0">Malavika</h6>
                                    <small className="text-muted">Supporter</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
}
