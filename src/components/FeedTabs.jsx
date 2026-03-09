import { FEEDS } from "../utils";

/**
 * Sticky horizontal feed switcher.
 *
 * @param {{ active: string, onChange: function }} props
 */
export default function FeedTabs({ active, onChange }) {
  return (
    <nav
      style={{
        display:        "flex",
        borderBottom:   "1px solid #141414",
        background:     "#090909",
        padding:        "0 24px",
        position:       "sticky",
        top:            56,
        zIndex:         40,
        backdropFilter: "blur(8px)",
      }}
    >
      {FEEDS.map((f) => (
        <button
          key={f.key}
          onClick={() => onChange(f.key)}
          style={{
            padding:      "11px 12px",
            background:   "none",
            border:       "none",
            cursor:       "pointer",
            fontSize:     10,
            letterSpacing:"0.12em",
            fontFamily:   "'IBM Plex Mono', monospace",
            fontWeight:   600,
            color:        active === f.key ? "#ff6600" : "#333",
            borderBottom: active === f.key
              ? "2px solid #ff6600"
              : "2px solid transparent",
            transition: "color 0.12s, border-color 0.12s",
          }}
        >
          {f.label}
        </button>
      ))}
    </nav>
  );
}
