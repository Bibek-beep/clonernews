import { useState, useEffect } from "react";
import { fetchBatch } from "../api";
import { styles } from "../utils";
import Comment from "./Comment";
import PollOptions from "./PollOptions";

/**
 * Expandable panel shown beneath a selected post card.
 * Must be rendered with key={item.id} from the parent so it remounts
 * on post change — this avoids needing synchronous setState resets in effects.
 *
 * @param {{ item: object }} props
 */
export default function CommentsPanel({ item }) {
  const [topIds, setTopIds]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const kids = item.kids;

    if (!kids?.length) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    fetchBatch(kids)
      .then((k) => {
        if (cancelled) return;
        setTopIds([...k].sort((a, b) => b.time - a.time).map((i) => i.id));
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      style={{
        borderTop:  "1px solid #181818",
        background: "#080808",
        padding:    "20px 24px",
        maxHeight:  560,
        overflowY:  "auto",
      }}
    >
      {item.text && (
        <div
          style={{
            color: "#aaa", fontSize: 14, lineHeight: 1.75, marginBottom: 24,
            padding: "14px 18px", background: "#0f0f0f",
            borderRadius: 4, borderLeft: "3px solid #2a2a2a",
            fontFamily: "Georgia, 'Times New Roman', serif",
          }}
          dangerouslySetInnerHTML={{ __html: item.text }}
        />
      )}

      {item.type === "poll" && item.parts?.length > 0 && (
        <PollOptions ids={item.parts} />
      )}

      <div
        style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center", marginBottom: 18,
        }}
      >
        <span style={styles.sectionLabel}>{item.descendants || 0} COMMENTS</span>
        {item.url && (
          <a href={item.url} target="_blank" rel="noopener noreferrer" style={styles.link}>
            ↗ open story
          </a>
        )}
      </div>

      {loading && <div style={styles.subtle}>loading comments…</div>}
      {!loading && topIds.length === 0 && (
        <div style={styles.subtle}>no comments yet</div>
      )}

      {topIds.map((id) => (
        <Comment key={id} id={id} />
      ))}
    </div>
  );
}
