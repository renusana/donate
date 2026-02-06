// Progress bar

import { useEffect, useState } from "react";

export default function ProgressBar({ raised, goal }) {
  const targetPercent = Math.min(
    100,
    Math.round((raised / goal) * 100)
  );

  const [percent, setPercent] = useState(0);

  // Animate on mount / value change
  useEffect(() => {
    const timer = setTimeout(() => {
      setPercent(targetPercent);
    }, 100); // small delay triggers animation

    return () => clearTimeout(timer);
  }, [targetPercent]);

  return (
    <>
      <div className="progress mb-2" style={{ height: "22px" }}>
        <div
          className="progress-bar progress-bar-striped progress-bar-animated bg-warning"
          role="progressbar"
          style={{ width: `${percent}%` }}
          aria-valuenow={percent}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          {percent}%
        </div>
      </div>

      <small className="text-muted">
        ₹{raised.toLocaleString()} raised of ₹{goal.toLocaleString()}
      </small>
    </>
  );
}
