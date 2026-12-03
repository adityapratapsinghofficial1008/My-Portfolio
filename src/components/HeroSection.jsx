import { ArrowDownIcon, ArrowUpRightIcon } from "./Icons.jsx";
import profilePhoto from "../assets/photo/MyPhoto.png";

export default function HeroSection() {
  return (
    <header className="hero">
      <div className="hero-art" aria-hidden="true">
        <div className="hero-glow" />
        <svg className="contours" viewBox="0 0 800 800" fill="none">
          <g stroke="#ff8c59" strokeOpacity=".16">
            {[332, 282, 234, 190, 148, 110, 74, 42].map((radius) => (
              <ellipse key={radius} cx="400" cy="400" rx={radius} ry={radius} />
            ))}
          </g>
        </svg>
        <div
          className="portrait"
          style={{ "--photo": `url("${profilePhoto}")` }}
          aria-hidden="true"
        >
          <div className="p-layer p-base" />
          <div className="p-layer gl p-red" />
          <div className="p-layer gl p-cyan" />
          <div className="p-halftone" />
          <div className="p-scan" />
          <div className="p-edge" />
        </div>
      </div>

      <div className="hero-top">
        <div className="mono">
          <span className="dot" />
          Full-stack developer · Junior developer
        </div>
        <div className="mono hide-sm">Mumbai, India · Shipping since 2026</div>
      </div>

      <div className="hero-rail" aria-hidden="true">
        <div className="mono mono-a">01 / Presence</div>
        <div className="plus">+</div>
        <ul>
          <li>Frontend</li>
          <li>Backend</li>
          <li>Security</li>
        </ul>
      </div>

      <h1 className="hero-name">
        <span className="l1">Adityapratap</span>
        <span className="l2">Singh</span>
      </h1>

      <div className="hero-sub">
        <span className="kicker">A builder&apos;s approach to software</span>
        I build full-stack products, AI-powered tools, and the interfaces that make them feel simple.
      </div>

      <div className="hero-cta">
        <a href="#work" className="btn btn-solid">
          Explore my work <ArrowDownIcon />
        </a>
        <a href="#contact" className="btn btn-ghost">
          Start a conversation <ArrowUpRightIcon size={11} />
        </a>
      </div>

      <div className="hero-foot">
        <a href="#about" className="mono scroll-cue">
          Scroll to discover <ArrowDownIcon size={10} />
        </a>
        <div className="mono hide-sm">Building in public · 2026</div>
        <div className="mono hide-sm">An ongoing exploration ↗</div>
      </div>
    </header>
  );
}
