// Footer page

import brandlogo from "../assets/images/brandlogo.webp"; 

export default function Footer() {
    return (
        <footer className="bg-dark text-white pt-5">
            <div className="container">
                <div className="row">

                    {/* Brand Column */}
                    <div className="col-md-4 mb-4">
                        <div className="d-flex align-items-center mb-3">
                            <img
                                src={brandlogo}
                                alt="CharityCare Logo"
                                width="50"
                                className="me-2 rounded-circle"
                            />
                            <h5 className="mb-0 fw-bold">CharityCare</h5>
                        </div>
                        <p className="text-white">
                            CharityCare is dedicated to supporting education,
                            food, and healthcare initiatives for communities in need.
                        </p>
                    </div>

                    {/* Column 2 – Quick Links */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold mb-3 text-info">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <a href="/" className="text-decoration-none text-white">
                                    Home
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="/about" className="text-decoration-none text-white">
                                    About Us
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="/causes" className="text-decoration-none text-white">
                                    Our Causes
                                </a>
                            </li>
                            <li>
                                <a href="/contact" className="text-decoration-none text-white">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3 – Support */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold mb-3 text-info">Support</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">Donate</li>
                            <li className="mb-2">Volunteer</li>
                            <li className="mb-2">Privacy Policy</li>
                            <li>Terms & Conditions</li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <hr className="border-secondary" />

                {/* Copyright */}
                <div className="text-center pb-3">
                    © 2026 <span className="text-white fw-semibold">CharityCare</span>. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
