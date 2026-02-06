// Donate page

import { useState, useEffect } from "react";
import donateimg from "../assets/images/donateimg.jpg";

export default function Donate() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        amount: ""
    });

    const [submitted, setSubmitted] = useState(false);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        if (showModal) {
            document.body.classList.add("modal-open");
        } else {
            document.body.classList.remove("modal-open");
        }

        return () => document.body.classList.remove("modal-open");
    }, [showModal]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (formData.name && formData.email && formData.amount > 0) {
            setShowModal(true);
        }
    };

    const closeModal = () => {
        setShowModal(false);
        setFormData({ name: "", email: "", amount: "" });
        setSubmitted(false);
    };

    return (
        <div className="container py-5">
            <div className="row align-items-center p-5 rounded-4 shadow-sm">

                {/* Left Image */}
                <div className="col-md-6 text-center mb-4 mb-md-0">
                    <img
                        src={donateimg}
                        alt="Donate"
                        className="img-fluid rounded shadow"
                    />
                </div>

                {/* Right Form */}
                <div className="col-md-6">
                    <h2 className="mb-4 text-center">Make a Donation</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">
                                <i className="bi bi-person-heart me-2"></i>Full Name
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
                                <i className="bi bi-currency-rupee me-2"></i>Donation Amount
                            </label>
                            <input
                                type="number"
                                name="amount"
                                className={`form-control ${submitted && !formData.amount && "is-invalid"}`}
                                value={formData.amount}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">Enter a valid amount</div>
                        </div>

                        <button className="btn btn-success w-100">
                            <i className="bi bi-heart-fill me-2"></i>Donate Now
                        </button>
                    </form>
                </div>
            </div>

            {/* ✅ Success Modal (NO fade bug) */}
            {showModal && (
                <div
                    className="modal show d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content rounded-4">
                            <div className="modal-header border-0">
                                <h5 className="modal-title text-success">
                                    <i className="bi bi-check-circle-fill me-2"></i>
                                    Donation Successful
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={closeModal}
                                ></button>
                            </div>

                            <div className="modal-body text-center">
                                <p className="fs-5">
                                    Thank you <strong>{formData.name}</strong> ❤️
                                </p>
                                <p>
                                    Your donation of <strong>₹{formData.amount}</strong> has been received.
                                </p>
                                <p className="text-muted">
                                    Together, we make a difference.
                                </p>
                            </div>

                            <div className="modal-footer border-0">
                                <button
                                    className="btn btn-success w-100"
                                    onClick={closeModal}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
