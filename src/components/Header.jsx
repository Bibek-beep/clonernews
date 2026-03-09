/**
 * Sticky app header with logo, title, item counter, and live indicator.
 *
 * @param {{ loaded: number, total: number }} props
 */
export default function Header({ loaded, total }) {
  return (
    <header
      style={{
        position:       "sticky",
        top:            0,
        zIndex:         50,
        background:     "rgba(9,9,9,0.96)",
        backdropFilter: "blur(12px)",
        borderBottom:   "1px solid #161616",
        padding:        "13px 24px",
        display:        "flex",
        alignItems:     "center",
        gap:            14,
      }}
    >
      {/* ── Logo + wordmark ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 30, height: 30, background: "#ff6600", borderRadius: 5,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 15, lineHeight: 1 }}>Y</span>
        </div>
        <span
          style={{
            fontFamily:    "'Cormorant Garamond', Georgia, serif",
            fontSize:      21,
            fontWeight:    700,
            color:         "#f0f0f0",
            letterSpacing: "-0.02em",
          }}
        >
          Hacker News
        </span>
      </div>

      {/* ── Right side: counter + live badge ── */}
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 20 }}>
        {total > 0 && (
          <span style={{ color: "#2a2a2a", fontSize: 11 }}>
            {loaded} / {total}
          </span>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              width: 7, height: 7, borderRadius: "50%", background: "#4ade80",
              display: "inline-block",
              animation: "pulse-dot 2s ease infinite",
            }}
          />
          <span style={{ fontSize: 10, color: "#4ade80", letterSpacing: "0.12em" }}>LIVE</span>
        </div>
      </div>
    </header>
  );
}
