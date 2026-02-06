// Cause Card

import ProgressBar from "./ProgressBar";
import { Link } from "react-router-dom";

export default function CauseCard({ cause }) {
    return (
        <div className="card shadow-sm h-100">
            <img
                src={cause.image}
                className="card-img-top"
                alt={cause.title}
                style={{ height: "200px", objectFit: "cover" }}
            />

            <div className="card-body">
                <h5 className="card-title">{cause.title}</h5>
                <p className="card-text">{cause.description}</p>

                <ProgressBar raised={cause.raised} goal={cause.goal} />

                <Link to="/donate" className="btn btn-success mt-3 w-100">
                    Donate
                </Link>
            </div>
        </div>
    );
}
