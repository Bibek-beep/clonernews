import { useState, useEffect, useRef, useCallback } from "react";

import { getFeed, getUpdates, fetchBatch, PAGE_SIZE, LIVE_POLL_MS } from "./api";
import globalCss from "./globalStyles";

import Header       from "./components/Header";
import FeedTabs     from "./components/FeedTabs";
import LiveToast    from "./components/LiveToast";
import PostCard     from "./components/PostCard";
import CommentsPanel from "./components/CommentsPanel";

export default function App() {
  // ── UI state ────────────────────────────────────────────────────────────────
  const [activeFeed,  setActiveFeed]  = useState("top");
  const [items,       setItems]       = useState([]);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState(null);
  const [selected,    setSelected]    = useState(null);
  const [totalLoaded, setTotalLoaded] = useState(0);

  // Live-update queue & toast count
  const [liveQueue,   setLiveQueue]   = useState([]);
  const [toast,       setToast]       = useState(null);

  // ── Refs (stable across renders, no re-render on change) ────────────────────
  const allIdsRef    = useRef([]);   // full sorted ID list for current feed
  const pageRef      = useRef(0);    // next page to load
  const loadingRef   = useRef(false);
  const seenRef      = useRef(new Set());
  const firstPollRef = useRef(true); // skip toast on the very first poll
  const loaderRef    = useRef(null); // IntersectionObserver sentinel
  const listRef      = useRef(null);

  // ── Load next page of items ──────────────────────────────────────────────────
  const loadMore = useCallback(async () => {
    if (loadingRef.current) return;
    const start = pageRef.current * PAGE_SIZE;
    if (start >= allIdsRef.current.length) return;

    loadingRef.current = true;
    setLoading(true);

    try {
      const slice  = allIdsRef.current.slice(start, start + PAGE_SIZE);
      const batch  = await fetchBatch(slice);
      const fresh  = batch.filter((i) => !seenRef.current.has(i.id));
      fresh.forEach((i) => seenRef.current.add(i.id));
      const sorted = [...fresh].sort((a, b) => b.time - a.time);

      setItems((prev) => [...prev, ...sorted]);
      setTotalLoaded((n) => n + sorted.length);
      pageRef.current++;
    } catch (e) {
      setError(e.message);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  // ── Reload when feed tab changes ─────────────────────────────────────────────
  useEffect(() => {
    setItems([]);
    setSelected(null);
    setError(null);
    setTotalLoaded(0);
    allIdsRef.current  = [];
    pageRef.current    = 0;
    seenRef.current    = new Set();
    firstPollRef.current = true;

    setLoading(true);
    getFeed(activeFeed)
      .then((ids) => {
        allIdsRef.current = ids;
        loadMore();
      })
      .catch((e) => { setError(e.message); setLoading(false); });
  }, [activeFeed, loadMore]);

  // ── IntersectionObserver — infinite scroll ───────────────────────────────────
  useEffect(() => {
    const el = loaderRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) loadMore(); },
      { rootMargin: "400px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [loadMore]);

  // ── Live-data polling every LIVE_POLL_MS ─────────────────────────────────────
  useEffect(() => {
    const poll = async () => {
      try {
        const updates = await getUpdates();
        const newIds  = (updates.items || []).filter((id) => !seenRef.current.has(id));
        if (!newIds.length) return;

        const batch   = await fetchBatch(newIds.slice(0, 12));
        const stories = batch.filter((i) => i.type !== "comment" && i.type !== "pollopt");
        if (!stories.length) return;

        // Skip the very first poll to avoid false "new items" on mount
        if (firstPollRef.current) { firstPollRef.current = false; return; }

        setLiveQueue((prev) => {
          const combined = [...stories, ...prev];
          return combined
            .filter((i, idx, arr) => arr.findIndex((x) => x.id === i.id) === idx)
            .slice(0, 30);
        });
        setToast((t) => (t || 0) + stories.length);
      } catch { /* silently ignore poll errors */ }
    };

    const id = setInterval(poll, LIVE_POLL_MS);
    return () => clearInterval(id);
  }, []);

  // ── Merge queued live items into the top of the feed ─────────────────────────
  const mergeLive = useCallback(() => {
    const fresh = liveQueue.filter((i) => !seenRef.current.has(i.id));
    fresh.forEach((i) => seenRef.current.add(i.id));
    const sorted = [...fresh].sort((a, b) => b.time - a.time);

    setItems((prev) => [...sorted, ...prev]);
    setTotalLoaded((n) => n + sorted.length);
    setLiveQueue([]);
    setToast(null);
    listRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [liveQueue]);

  const hasMore = allIdsRef.current.length > pageRef.current * PAGE_SIZE;

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{globalCss}</style>

      <div style={{ minHeight: "100vh", background: "#090909", maxWidth: 820, margin: "0 auto" }}>

        <Header loaded={totalLoaded} total={allIdsRef.current.length} />

        <FeedTabs active={activeFeed} onChange={setActiveFeed} />

        <LiveToast
          count={toast}
          onShow={mergeLive}
          onDismiss={() => setToast(null)}
        />

        {/* ── Error banner ── */}
        {error && (
          <div
            style={{
              margin: "16px 24px", padding: "12px 16px",
              background: "#160606", border: "1px solid #3a0a0a",
              borderRadius: 4, color: "#f87171", fontSize: 12,
            }}
          >
            ⚠ {error} —{" "}
            <button
              onClick={() => { setError(null); loadMore(); }}
              style={{
                background: "none", border: "none", color: "#f87171",
                cursor: "pointer", textDecoration: "underline",
                fontFamily: "inherit", fontSize: 12,
              }}
            >
              retry
            </button>
          </div>
        )}

        {/* ── Feed list ── */}
        <main ref={listRef}>
          {items.map((item, i) => (
            <div
              key={item.id}
              className="post-enter"
              style={{ animationDelay: `${Math.min(i % PAGE_SIZE, 10) * 20}ms` }}
            >
              <PostCard
                item={item}
                selected={selected?.id === item.id}
                onSelect={setSelected}
                rank={i + 1}
              />
              {selected?.id === item.id && <CommentsPanel key={item.id} item={item} />}
            </div>
          ))}

          {/* Empty state */}
          {!loading && !error && items.length === 0 && (
            <div
              style={{
                padding: "60px 24px", textAlign: "center",
                color: "#222", fontSize: 12, letterSpacing: "0.1em",
              }}
            >
              NO STORIES LOADED
            </div>
          )}

          {/* ── Infinite scroll sentinel / Load More ── */}
          <div
            ref={loaderRef}
            style={{ height: 60, display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            {loading && (
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    style={{
                      width: 4, height: 4, borderRadius: "50%", background: "#2a2a2a",
                      animation: `pulse-dot 1.2s ease ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
            )}
            {!loading && !hasMore && items.length > 0 && (
              <span style={{ color: "#1e1e1e", fontSize: 10, letterSpacing: "0.12em" }}>
                END OF FEED
              </span>
            )}
            {!loading && hasMore && items.length > 0 && (
              <button
                onClick={loadMore}
                style={{
                  background: "none", border: "1px solid #1e1e1e", color: "#333",
                  padding: "8px 20px", borderRadius: 4, cursor: "pointer",
                  fontSize: 10, fontFamily: "'IBM Plex Mono', monospace",
                  letterSpacing: "0.1em",
                }}
              >
                LOAD MORE
              </button>
            )}
          </div>
        </main>
      </div>
    </>
  );
}