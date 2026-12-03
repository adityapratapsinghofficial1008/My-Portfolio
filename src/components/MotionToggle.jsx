import { useEffect, useState } from "react";

export default function MotionToggle() {
  const [motionEnabled, setMotionEnabled] = useState(true);

  useEffect(() => {
    document.body.classList.toggle("no-motion", !motionEnabled);
    return () => document.body.classList.remove("no-motion");
  }, [motionEnabled]);

  return (
    <button
      className="motion-toggle"
      type="button"
      aria-pressed={motionEnabled}
      onClick={() => setMotionEnabled((enabled) => !enabled)}
    >
      <span className="bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{motionEnabled ? "Motion on" : "Motion off"}</span>
    </button>
  );
}
