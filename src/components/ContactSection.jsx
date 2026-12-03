import { GitHubIcon, LinkedInIcon, PhoneIcon } from "./Icons.jsx";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/adityapratapsinghofficial1008",
    Icon: GitHubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/adityapratap-singh-443982383/",
    Icon: LinkedInIcon,
    external: true,
  },
  { label: "+91 77385 39956", href: "tel:+917738539956", Icon: PhoneIcon },
];

export default function ContactSection() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="mono reveal">
          <span
            className="dot"
            style={{
              display: "inline-block",
              width: 5,
              height: 5,
              background: "var(--accent)",
              borderRadius: "50%",
              marginRight: 9,
              verticalAlign: "middle",
            }}
          />
          05 / The next chapter
        </div>
        <h2 className="reveal">
          Let&apos;s build
          <br />
          <em>something that ships.</em>
        </h2>
        <p className="lead reveal">
          Open to junior full-stack roles, backend work, and projects where AI has to be more than a
          demo.
        </p>
        <a className="mail reveal" href="mailto:adityapratapsingh1008@gmail.com">
          adityapratapsingh1008@gmail.com
          <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2 10 10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </a>
        <div className="socials reveal">
          {socials.map(({ label, href, Icon, external }) => (
            <a
              href={href}
              key={label}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <Icon /> {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
