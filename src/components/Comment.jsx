import { useState, useEffect } from "react";
import { getItem, fetchBatch } from "../api";
import { timeAgo, styles } from "../utils";

/**
 * Renders a single HN comment and, recursively, all its children.
 * @param {number}  id        - HN item id
 * @param {number}  depth     - nesting depth (0 = top-level)
 * @param {number}  maxDepth  - stop recursing after this depth
 */
export default function Comment({ id, depth = 0, maxDepth = 5 }) {
  const [item, setItem]   = useState(null);
  const [kids, setKids]   = useState([]);          // sorted child ids
  const [open, setOpen]   = useState(depth < 3);   // auto-collapse deep threads

  useEffect(() => {
    getItem(id)
      .then((d) => {
        if (!d || d.deleted || d.dead) return;
        setItem(d);
        if (d.kids?.length && depth < maxDepth) {
          fetchBatch(d.kids).then((k) =>
            setKids([...k].sort((a, b) => b.time - a.time).map((i) => i.id))
          );
        }
      })
      .catch(() => {});
  }, [id]);

  if (!item) return null;

  return (
    <div
      style={{
        marginLeft:   depth * 14,
        borderLeft:   `2px solid ${depth % 2 === 0 ? "#1e1e1e" : "#161616"}`,
        paddingLeft:  12,
        marginBottom: 10,
      }}
    >
      {/* ── Meta row ── */}
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 5 }}>
        <span style={{ color: "#ff6600", fontSize: 11, fontWeight: 600 }}>{item.by}</span>
        <span style={{ color: "#3a3a3a", fontSize: 10 }}>{timeAgo(item.time)} ago</span>
        {kids.length > 0 && (
          <button onClick={() => setOpen((o) => !o)} style={styles.toggleBtn}>
            {open ? "▾" : `▸ ${kids.length}`}
          </button>
        )}
      </div>

      {/* ── Body ── */}
      <div
        style={{ color: "#999", fontSize: 13, lineHeight: 1.65, wordBreak: "break-word" }}
        dangerouslySetInnerHTML={{ __html: item.text || "" }}
      />

      {/* ── Children ── */}
      {open && depth < maxDepth && kids.map((k) => (
        <Comment key={k} id={k} depth={depth + 1} maxDepth={maxDepth} />
      ))}
    </div>
  );
}
