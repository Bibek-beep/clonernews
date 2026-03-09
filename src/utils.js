// ─── Formatting helpers ───────────────────────────────────────────────────────

export const timeAgo = (unix) => {
  const s = Math.floor(Date.now() / 1000 - unix);
  if (s < 60)    return `${s}s`;
  if (s < 3600)  return `${Math.floor(s / 60)}m`;
  if (s < 86400) return `${Math.floor(s / 3600)}h`;
  return `${Math.floor(s / 86400)}d`;
};

export const domain = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return null; }
};

export const stripHtml = (html = "") =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

// ─── Post type classification ─────────────────────────────────────────────────

export const itemType = (item) => {
  if (!item) return "STORY";
  if (item.type === "job")  return "JOB";
  if (item.type === "poll") return "POLL";
  if (item.title?.startsWith("Ask HN:"))  return "ASK";
  if (item.title?.startsWith("Show HN:")) return "SHOW";
  return "STORY";
};

// ─── Badge color tokens ───────────────────────────────────────────────────────

export const BADGE = {
  STORY: { bg: "#2a1400", color: "#ff6600", border: "#5a2800" },
  JOB:   { bg: "#0d2a0d", color: "#4ade80", border: "#1a5a1a" },
  POLL:  { bg: "#1e0a2e", color: "#c084fc", border: "#3e1a5e" },
  ASK:   { bg: "#0a1e2e", color: "#60a5fa", border: "#1a3e5e" },
  SHOW:  { bg: "#2e1e00", color: "#fbbf24", border: "#5e3e00" },
};

// ─── Feed tab definitions ─────────────────────────────────────────────────────

export const FEEDS = [
  { key: "top",  label: "TOP"  },
  { key: "new",  label: "NEW"  },
  { key: "best", label: "BEST" },
  { key: "ask",  label: "ASK"  },
  { key: "show", label: "SHOW" },
  { key: "job",  label: "JOBS" },
];

// ─── Shared inline style tokens ───────────────────────────────────────────────

export const styles = {
  toggleBtn: {
    background: "none", border: "none", color: "#333", cursor: "pointer",
    fontSize: 11, fontFamily: "inherit", padding: "0 4px",
  },
  sectionLabel: {
    fontSize: 10, letterSpacing: "0.12em", color: "#3a3a3a",
    fontWeight: 700, marginBottom: 14, display: "block",
  },
  link: {
    color: "#444", fontSize: 11, textDecoration: "none",
    fontFamily: "'IBM Plex Mono', monospace",
  },
  subtle: {
    color: "#2a2a2a", fontSize: 11, textAlign: "center", padding: "24px 0",
  },
};
