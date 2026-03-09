// ─── Hacker News Firebase API ────────────────────────────────────────────────

const BASE = "https://hacker-news.firebaseio.com/v0";
const _cache = new Map();

// Simple cache wrapper
const getJSON = async (url) => {
  if (_cache.has(url)) return _cache.get(url);
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const data = await r.json();
  _cache.set(url, data);
  return data;
};

/** Fetch a single item by id */
export const getItem = (id) => getJSON(`${BASE}/item/${id}.json`);

/** Fetch live updates object { items: [...ids], profiles: [...] } */
export const getUpdates = () =>
  fetch(`${BASE}/updates.json`).then((r) => r.json());

/** Fetch a batch of items in parallel, silently drop failures */
export const fetchBatch = (ids) =>
  Promise.all(ids.map((id) => getItem(id).catch(() => null))).then((r) =>
    r.filter(Boolean)
  );

const FEED_MAP = {
  top:  "topstories",
  new:  "newstories",
  best: "beststories",
  ask:  "askstories",
  show: "showstories",
  job:  "jobstories",
};

/**
 * Fetch the list of IDs for a named feed.
 * Always busts its own cache so switching tabs gets fresh IDs.
 */
export const getFeed = (key) => {
  const url = `${BASE}/${FEED_MAP[key]}.json`;
  _cache.delete(url);
  return getJSON(url);
};

export const PAGE_SIZE = 20;
export const LIVE_POLL_MS = 5000;
