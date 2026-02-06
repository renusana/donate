// Causes page

import CauseCard from "../components/CauseCard";
import causes from "../data/causes";

export default function Causes() {
    return (
        <div className="container py-5">
            <h2 className="mb-4">Our Causes</h2>

            <div className="row">
                {causes.map((cause) => (
                    <div className="col-md-4 mb-4" key={cause.id}>
                        <CauseCard cause={cause} />
                    </div>
                ))}
            </div>
        </div>
    );
}

