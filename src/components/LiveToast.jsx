/**
 * Fixed toast notification that appears when live items are queued.
 *
 * @param {{ count: number, onShow: function, onDismiss: function }} props
 */
export default function LiveToast({ count, onShow, onDismiss }) {
  if (!count) return null;

  return (
    <div
      style={{
        position:   "fixed",
        top:        76,
        right:      20,
        zIndex:     100,
        background: "#111",
        border:     "1px solid #252525",
        borderLeft: "3px solid #ff6600",
        borderRadius: 5,
        padding:    "10px 14px",
        display:    "flex",
        alignItems: "center",
        gap:        12,
        boxShadow:  "0 8px 32px rgba(0,0,0,0.9)",
        animation:  "slide-in 0.25s ease",
        fontFamily: "'IBM Plex Mono', monospace",
      }}
    >
      <span style={{ color: "#ff6600", fontSize: 11 }}>↑ {count} new</span>

      <button
        onClick={onShow}
        style={{
          background:    "#ff6600",
          border:        "none",
          color:         "#000",
          padding:       "3px 10px",
          borderRadius:  3,
          cursor:        "pointer",
          fontSize:      10,
          fontFamily:    "inherit",
          fontWeight:    700,
          letterSpacing: "0.05em",
        }}
      >
        SHOW
      </button>

      <button
        onClick={onDismiss}
        style={{
          background: "none",
          border:     "none",
          color:      "#444",
          cursor:     "pointer",
          fontSize:   16,
          lineHeight: 1,
          padding:    "0 2px",
        }}
      >
        ×
      </button>
    </div>
  );
}
