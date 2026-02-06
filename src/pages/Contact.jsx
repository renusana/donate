// Contact page

import { useState } from "react";
import contactimg from "../assets/images/contactimg.avif"; 

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (formData.name && formData.email && formData.message) {
            alert("Message sent successfully 🌟✔️🌟!");
            setFormData({ name: "", email: "", message: "" });
            setSubmitted(false);
        }
    };

    return (
        <div className="container py-5">
            <div className="row align-items-center p-5 rounded-4 shadow-sm">

                {/* Left Form */}
                <div className="col-md-6">
                    <h2 className="mb-4 text-center">Contact Us</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">
                                <i className="bi bi-person me-2"></i>Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                className={`form-control ${submitted && !formData.name && "is-invalid"}`}
                                value={formData.name}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">Name is required</div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                <i className="bi bi-envelope me-2"></i>Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                className={`form-control ${submitted && !formData.email && "is-invalid"}`}
                                value={formData.email}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">Valid email is required</div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                <i className="bi bi-chat-dots me-2"></i>Message
                            </label>
                            <textarea
                                name="message"
                                rows="4"
                                className={`form-control ${submitted && !formData.message && "is-invalid"}`}
                                value={formData.message}
                                onChange={handleChange}
                            ></textarea>
                            <div className="invalid-feedback">Message is required</div>
                        </div>

                        <button className="btn btn-success">
                            <i className="bi bi-send me-2"></i>Send Message
                        </button>
                    </form>
                </div>

                {/* Right Image */}
                <div className="col-md-6 text-center">
                    <img
                        src={contactimg}
                        alt="Contact"
                        className="img-fluid rounded shadow"
                    />
                </div>

            </div>
        </div>
    );
}
