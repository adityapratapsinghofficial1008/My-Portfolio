import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    const cursor = document.querySelector(".custom-cursor");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    if (!cursor || !finePointer.matches) return undefined;

    function moveCursor(event) {
      if (event.pointerType === "touch") {
        cursor.classList.remove("visible");
        return;
      }

      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      cursor.classList.add("visible");
    }

    function hideCursor() {
      cursor.classList.remove("visible");
    }

    window.addEventListener("pointermove", moveCursor, { passive: true });
    document.documentElement.addEventListener("pointerleave", hideCursor);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      document.documentElement.removeEventListener("pointerleave", hideCursor);
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <span className="ring" />
      <span className="dot" />
    </div>
  );
}
