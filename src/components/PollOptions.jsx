import { useState, useEffect } from "react";
import { fetchBatch } from "../api";
import { stripHtml, styles } from "../utils";

/**
 * Renders a bar chart of poll options sorted by score descending.
 * @param {number[]} ids  - part ids from the parent poll item
 */
export default function PollOptions({ ids }) {
  const [opts, setOpts] = useState([]);

  useEffect(() => {
    fetchBatch(ids).then((o) =>
      setOpts([...o].sort((a, b) => b.score - a.score))
    );
  }, []);

  const max = opts[0]?.score || 1;

  return (
    <div style={{ marginBottom: 20 }}>
      <span style={styles.sectionLabel}>POLL OPTIONS</span>

      {opts.map((o) => (
        <div key={o.id} style={{ marginBottom: 12 }}>
          {/* Label + score */}
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ color: "#ccc", fontSize: 13 }}>{stripHtml(o.text)}</span>
            <span style={{ color: "#ff6600", fontSize: 12, marginLeft: 16 }}>
              {o.score} pts
            </span>
          </div>

          {/* Progress bar */}
          <div style={{ height: 3, background: "#1a1a1a", borderRadius: 2 }}>
            <div
              style={{
                height: "100%",
                borderRadius: 2,
                width: `${((o.score / max) * 100).toFixed(1)}%`,
                background: "linear-gradient(90deg, #ff6600, #ff9900)",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
