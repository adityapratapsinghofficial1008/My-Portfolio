const footerColumns = [
  {
    title: "Elsewhere",
    links: [
      { label: "GitHub", href: "https://github.com/adityapratapsinghofficial1008" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/adityapratap-singh-443982383/",
      },
      { label: "Email", href: "mailto:adityapratapsingh1008@gmail.com" },
    ],
  },
  {
    title: "This page",
    links: [
      { label: "Work", href: "#work" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div className="col">
            <div className="fname">
              Adityapratap <em>Singh</em>
            </div>
            <p>
              Full-stack developer · Mumbai, India
              <br />
              Open to work.
            </p>
          </div>
          {footerColumns.map((column) => (
            <div className="col" key={column.title}>
              <h5>{column.title}</h5>
              <ol>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <div className="foot-bot">
          <div className="mono">© {year} Adityapratap Singh</div>
          <div className="mono">Hand-built. No template.</div>
        </div>
      </div>
    </footer>
  );
}
