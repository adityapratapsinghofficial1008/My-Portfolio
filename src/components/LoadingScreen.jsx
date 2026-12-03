import { useEffect, useState } from "react";

const LOADING_STEPS = [
  "Compiling ideas",
  "Securing endpoints",
  "Wiring up APIs",
  "Polishing pixels",
  "Ready",
];

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(LOADING_STEPS[0]);
  const [isExiting, setIsExiting] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!isVisible) return undefined;
    document.body.classList.add("loading");
    return () => document.body.classList.remove("loading");
  }, [isVisible]);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const duration = reducedMotion ? 300 : 2600;
    let startTime;
    let animationFrame;
    let exitTimer;
    let removeTimer;

    function tick(now) {
      if (startTime === undefined) startTime = now;
      const progressRatio = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progressRatio) ** 3;
      const nextProgress = Math.round(easedProgress * 100);

      setProgress(nextProgress);
      setStep(LOADING_STEPS[Math.min(Math.floor(nextProgress / 21), 4)]);

      if (progressRatio < 1) {
        animationFrame = window.requestAnimationFrame(tick);
        return;
      }

      exitTimer = window.setTimeout(() => {
        setIsExiting(true);
        removeTimer = window.setTimeout(
          () => setIsVisible(false),
          reducedMotion ? 1 : 900,
        );
      }, 380);
    }

    animationFrame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`loading-screen${isExiting ? " is-exiting" : ""}`}
      role="status"
      aria-live="polite"
    >
      <span className="loading-screen-sr-only">Loading portfolio: {step}</span>
      <div className="loading-screen-top" aria-hidden="true">
        <span>Portfolio · 2026</span>
        <span>Mumbai, India</span>
      </div>
      <div className="loading-screen-middle" aria-hidden="true">
        <div className="loading-ring">
          <svg viewBox="0 0 100 100">
            <circle className="loading-ring-track" cx="50" cy="50" r="46" />
            <circle
              className="loading-ring-progress"
              cx="50"
              cy="50"
              r="46"
              style={{ strokeDashoffset: 289 * (1 - progress / 100) }}
            />
          </svg>
          <span className="loading-orbit" />
          <span className="loading-mark">
            A<em>S</em>
          </span>
        </div>
        <span className="loading-screen-status">{step}</span>
      </div>
      <div className="loading-screen-bottom" aria-hidden="true">
        <div className="loading-screen-percent">
          <span>{progress}</span>
          <sup>%</sup>
        </div>
        <div className="loading-screen-name">
          Adityapratap Singh
          <br />
          Full-Stack · Cyber Security
        </div>
      </div>
      <div
        className="loading-screen-bar"
        aria-hidden="true"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
