import { useEffect, useRef, useState } from "react";

const MIN_THUMB_SIZE = 36;

export default function CustomScrollbar() {
  const trackRef = useRef(null);
  const draggingPointer = useRef(null);
  const [metrics, setMetrics] = useState({
    scrollY: 0,
    maxScroll: 0,
    thumbHeight: 0,
    thumbTop: 0,
  });

  useEffect(() => {
    let frame = 0;

    function updateMetrics() {
      frame = 0;
      const trackHeight = trackRef.current?.clientHeight ?? 0;
      const viewportHeight = window.innerHeight;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - viewportHeight,
        0,
      );
      const thumbHeight = Math.min(
        trackHeight,
        Math.max(
          MIN_THUMB_SIZE,
          (viewportHeight / document.documentElement.scrollHeight) * trackHeight,
        ),
      );
      const scrollY = Math.min(window.scrollY, maxScroll);
      const thumbTop =
        maxScroll > 0
          ? (scrollY / maxScroll) * Math.max(trackHeight - thumbHeight, 0)
          : 0;

      setMetrics({ scrollY, maxScroll, thumbHeight, thumbTop });
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateMetrics);
    }

    updateMetrics();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("load", scheduleUpdate);

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.documentElement);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("load", scheduleUpdate);
      resizeObserver.disconnect();
    };
  }, []);

  function scrollToPointer(clientY) {
    const track = trackRef.current;
    if (!track || metrics.maxScroll === 0) return;

    const trackHeight = track.clientHeight;
    const thumbTravel = Math.max(trackHeight - metrics.thumbHeight, 0);
    const thumbTop = Math.min(
      Math.max(clientY - track.getBoundingClientRect().top - metrics.thumbHeight / 2, 0),
      thumbTravel,
    );

    window.scrollTo(0, (thumbTop / (thumbTravel || 1)) * metrics.maxScroll);
  }

  function handlePointerDown(event) {
    if (event.button !== 0 || metrics.maxScroll === 0) return;
    event.preventDefault();
    draggingPointer.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    scrollToPointer(event.clientY);
  }

  function handlePointerMove(event) {
    if (draggingPointer.current === event.pointerId) {
      scrollToPointer(event.clientY);
    }
  }

  function handlePointerEnd(event) {
    if (draggingPointer.current === event.pointerId) {
      draggingPointer.current = null;
    }
  }

  function handleKeyDown(event) {
    const pageStep = window.innerHeight * 0.9;
    let nextScrollY;

    switch (event.key) {
      case "ArrowDown":
        nextScrollY = metrics.scrollY + 40;
        break;
      case "ArrowUp":
        nextScrollY = metrics.scrollY - 40;
        break;
      case "PageDown":
        nextScrollY = metrics.scrollY + pageStep;
        break;
      case "PageUp":
        nextScrollY = metrics.scrollY - pageStep;
        break;
      case "Home":
        nextScrollY = 0;
        break;
      case "End":
        nextScrollY = metrics.maxScroll;
        break;
      default:
        return;
    }

    event.preventDefault();
    window.scrollTo(0, Math.min(Math.max(nextScrollY, 0), metrics.maxScroll));
  }

  if (metrics.maxScroll === 0) return null;

  return (
    <div
      ref={trackRef}
      className="custom-scrollbar"
      role="scrollbar"
      aria-label="Page scroll"
      aria-controls="top"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={Math.round(metrics.maxScroll)}
      aria-valuenow={Math.round(metrics.scrollY)}
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onKeyDown={handleKeyDown}
    >
      <span
        className="custom-scrollbar-thumb"
        style={{
          height: `${metrics.thumbHeight}px`,
          transform: `translateY(${metrics.thumbTop}px)`,
        }}
      />
    </div>
  );
}
