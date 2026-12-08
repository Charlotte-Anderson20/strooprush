
import { useEffect, useState } from "react";
import { getRemainingTime } from "../gameLogic";

export default function Timer({
  duration = 60,
  startedAt,
  onComplete,
}) {
  const [remaining, setRemaining] = useState(duration);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const left = getRemainingTime(
        startedAt,
        performance.now(),
        duration
      );

      setRemaining(left);

      if (left <= 0) {
        window.clearInterval(interval);
        onComplete();
      }
    }, 40);

    return () => window.clearInterval(interval);
  }, [startedAt, duration, onComplete]);

  return (
    <>
      <div className="game-top">
        <div>
          <span className="section-label">
            YOUR CHALLENGE
          </span>

          <h2>
            Stay focused<span>.</span>
          </h2>
        </div>

        <div
          className={`timer-card ${
            remaining <= 10 ? "timer-warning" : ""
          }`}
        >
          <span className="timer-caption">TIME LEFT</span>

          <strong>
            {Math.ceil(remaining)}
            <small>s</small>
          </strong>
        </div>
      </div>

      <div className="timer-track">
        <div
          className="timer-fill"
          style={{
            width: `${(remaining / duration) * 100}%`,
          }}
        />
      </div>
    </>
  );
}
