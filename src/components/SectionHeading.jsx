export default function SectionHeading({ number, children, note }) {
  return (
    <div className="sec-head reveal">
      <div className="mono">
        <span className="dot" />
        {number} / {children}
      </div>
      {note && <div className="mono">{note}</div>}
    </div>
  );
}
