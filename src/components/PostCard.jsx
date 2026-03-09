import { useState } from "react";
import { timeAgo, domain, stripHtml, itemType, BADGE, styles } from "../utils";

/**
 * A single story/job/poll card in the feed list.
 *
 * @param {{ item: object, selected: boolean, onSelect: function, rank: number }} props
 */
export default function PostCard({ item, selected, onSelect, rank }) {
  const type  = itemType(item);
  const badge = BADGE[type];
  const dom   = item.url ? domain(item.url) : null;
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onClick={() => onSelect(selected ? null : item)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding:      "16px 24px",
        borderBottom: "1px solid #141414",
        cursor:       "pointer",
        background:   selected ? "#111" : hovered ? "#0d0d0d" : "transparent",
        transition:   "background 0.12s",
        position:     "relative",
      }}
    >
      {/* ── Top row: rank / badge / domain / age ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 9 }}>
        {rank && (
          <span style={{ color: "#2a2a2a", fontSize: 11, minWidth: 22, textAlign: "right" }}>
            {rank}.
          </span>
        )}
        <span
          style={{
            fontSize: 10, fontWeight: 700, letterSpacing: "0.09em",
            padding: "2px 8px", borderRadius: 3, flexShrink: 0,
            border: `1px solid ${badge.border}`,
            background: badge.bg, color: badge.color,
          }}
        >
          {type}
        </span>
        {dom && <span style={{ color: "#333", fontSize: 11 }}>{dom}</span>}
        <span style={{ marginLeft: "auto", color: "#2e2e2e", fontSize: 11 }}>
          {timeAgo(item.time)}
        </span>
      </div>

      {/* ── Title ── */}
      <h2
        style={{
          fontFamily:    "'Cormorant Garamond', Georgia, serif",
          fontSize:      18,
          fontWeight:    selected ? 700 : 600,
          lineHeight:    1.3,
          color:         selected ? "#fff" : "#e0e0e0",
          marginBottom:  10,
          letterSpacing: "-0.01em",
          paddingLeft:   rank ? 30 : 0,
        }}
      >
        {item.title}
      </h2>

      {/* ── Stats row ── */}
      <div style={{ display: "flex", gap: 16, alignItems: "center", paddingLeft: rank ? 30 : 0 }}>
        {item.score != null && (
          <span style={{ color: "#ff6600", fontSize: 12 }}>▲ {item.score}</span>
        )}
        {item.by && (
          <span style={{ color: "#333", fontSize: 12 }}>{item.by}</span>
        )}
        {item.descendants != null && (
          <span style={{ color: "#333", fontSize: 12 }}>◎ {item.descendants} comments</span>
        )}
        {item.url && (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{ ...styles.link, marginLeft: "auto" }}
          >
            ↗
          </a>
        )}
      </div>

      {/* ── Job text preview ── */}
      {item.type === "job" && item.text && (
        <p
          style={{
            marginTop: 10, color: "#555", fontSize: 12, lineHeight: 1.5,
            paddingLeft: rank ? 30 : 0,
            overflow: "hidden", display: "-webkit-box",
            WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
          }}
        >
          {stripHtml(item.text).slice(0, 160)}
        </p>
      )}

      {/* ── Expanded chevron ── */}
      {selected && (
        <div
          style={{
            position: "absolute", right: 24, top: "50%",
            transform: "translateY(-50%)", color: "#ff6600", fontSize: 16,
          }}
        >
          ▾
        </div>
      )}
    </article>
  );
}
