const bars = [38, 62, 44, 88, 56, 72, 34, 96, 48, 66, 28, 78];
const lines = [82, 78, 56, 64];

export default function BillAiPreview() {
  return (
    <div className="mock">
      <div className="m-row">
        <div className="m-card">
          <div className="m-lbl">Spend today</div>
          <div className="m-val">
            $12.48 <em>▲ 4.1%</em>
          </div>
        </div>
        <div className="m-card">
          <div className="m-lbl">Tokens</div>
          <div className="m-val">
            1.92<em>M</em>
          </div>
        </div>
        <div className="m-card">
          <div className="m-lbl">Requests</div>
          <div className="m-val">8,410</div>
        </div>
      </div>
      <div className="m-row" style={{ flex: 1, minHeight: 0 }}>
        <div className="m-pane" style={{ display: "flex", flexDirection: "column", padding: 10 }}>
          <div className="m-lbl">Cost by provider</div>
          <div className="m-bars">
            {bars.map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
        <div className="m-pane" style={{ flex: 0.8, padding: 10 }}>
          <div className="m-lbl">Keys</div>
          <div className="m-list">
            {lines.map((width) => (
              <div className="m-line" key={width} style={{ width: `${width}%` }} />
            ))}
          </div>
          <div className="m-pill" style={{ marginTop: "auto" }}>
            4 providers · live
          </div>
        </div>
      </div>
    </div>
  );
}
