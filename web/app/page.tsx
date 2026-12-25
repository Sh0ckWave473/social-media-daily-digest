"use client";

import { useMemo, useState } from "react";

type DigestVideo = {
  id: string;
  title: string;
  creator: string;
  length: string;
  category: "Video" | "Short";
  reason: string;
  color: string;
  mark: string;
};

const sampleVideos: DigestVideo[] = [
  {
    id: "aqz-KE-bpKQ",
    title: "A little inspiration for your afternoon",
    creator: "The Creative Desk",
    length: "8:42",
    category: "Video",
    reason: "From a channel you follow",
    color: "sage",
    mark: "C",
  },
  {
    id: "M7lc1UVf-VE",
    title: "Three ideas worth keeping",
    creator: "Field Notes Studio",
    length: "5:18",
    category: "Video",
    reason: "Matches a topic you chose",
    color: "peach",
    mark: "F",
  },
  {
    id: "ysz5S6PUM-U",
    title: "A quick creative reset",
    creator: "The Creative Desk",
    length: "0:48",
    category: "Short",
    reason: "From a channel you follow",
    color: "lavender",
    mark: "C",
  },
  {
    id: "ScMzIvxBSi4",
    title: "One thing to try this week",
    creator: "Good Work Journal",
    length: "6:07",
    category: "Video",
    reason: "Recently shared by a selected channel",
    color: "blue",
    mark: "G",
  },
];

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "grid") return <svg {...common}><rect x="3.5" y="3.5" width="7" height="7" rx="2" /><rect x="13.5" y="3.5" width="7" height="7" rx="2" /><rect x="3.5" y="13.5" width="7" height="7" rx="2" /><rect x="13.5" y="13.5" width="7" height="7" rx="2" /></svg>;
  if (name === "bookmark") return <svg {...common}><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-3.8L6 21V4.75Z" /></svg>;
  if (name === "settings") return <svg {...common}><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 1 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 1 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 1 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 1 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 1 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 1 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 1 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z" /></svg>;
  if (name === "play") return <svg {...common}><path d="m9 6 9 6-9 6V6Z" fill="currentColor" stroke="none" /></svg>;
  if (name === "clock") return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>;
  if (name === "check") return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
  if (name === "close") return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  if (name === "youtube") return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="4" fill="currentColor" stroke="none" /><path d="m10 9 5 3-5 3V9Z" fill="white" stroke="none" /></svg>;
  return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

export default function Home() {
  const [videos, setVideos] = useState(sampleVideos);
  const [activeId, setActiveId] = useState(sampleVideos[0].id);
  const [filter, setFilter] = useState<"All" | "Videos" | "Shorts">("All");
  const [notice, setNotice] = useState("");
  const [completedCount, setCompletedCount] = useState(0);

  const activeVideo = videos.find((video) => video.id === activeId) ?? videos[0];
  const activePosition = videos.findIndex((video) => video.id === activeId) + completedCount + 1;
  const visibleVideos = useMemo(
    () => videos.filter((video) => filter === "All" || video.category === (filter === "Shorts" ? "Short" : "Video")),
    [filter, videos],
  );
  const totalMinutes = videos.reduce((total, video) => {
    const [minutes, seconds] = video.length.split(":").map(Number);
    return total + minutes + (seconds >= 30 ? 1 : 0);
  }, 0);

  function removeVideo(id: string) {
    const next = videos.filter((video) => video.id !== id);
    setVideos(next);
    if (activeId === id && next.length) setActiveId(next[0].id);
    setNotice(next.length ? "Removed from today’s digest" : "Your digest is clear for today");
  }

  function markWatched() {
    if (!activeVideo) return;
    const currentIndex = videos.findIndex((video) => video.id === activeVideo.id);
    const next = videos[currentIndex + 1] ?? videos[0];
    setNotice(`Marked “${activeVideo.title}” as watched`);
    if (next && next.id !== activeVideo.id) setActiveId(next.id);
    setCompletedCount((count) => count + 1);
    setVideos((current) => current.filter((video) => video.id !== activeVideo.id));
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="Daily Digest home">
          <span className="brand-mark"><span /></span>
          <span>daily<span className="brand-light">digest</span></span>
        </a>

        <div className="side-label">YOUR SPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#digest"><Icon name="grid" size={19} />Today&apos;s digest</a>
          <button className="nav-link" onClick={() => setNotice("Saved videos will live here in a future build")}><Icon name="bookmark" size={19} />Saved for later</button>
        </nav>

        <div className="side-label sources-label">YOUR SOURCES</div>
        <div className="source-row"><span className="source-dot sage-dot">C</span><span>The Creative Desk</span><span className="source-count">12</span></div>
        <div className="source-row"><span className="source-dot peach-dot">F</span><span>Field Notes Studio</span><span className="source-count">8</span></div>
        <button className="add-source" onClick={() => setNotice("Connect YouTube to choose your channels")}><span>＋</span> Add a channel</button>

        <div className="sidebar-bottom">
          <div className="gentle-card">
            <span className="sun-icon">☼</span>
            <p>Small moments<br />add up.</p>
            <span className="gentle-caption">Your time is yours.</span>
          </div>
          <button className="nav-link settings-link" onClick={() => setNotice("Preferences are coming after account connection")}><Icon name="settings" size={19} />Preferences</button>
          <div className="profile-row"><span className="profile-avatar">J</span><span><strong>Guest profile</strong><small>Personal digest</small></span><span className="profile-dots">•••</span></div>
        </div>
      </aside>

      <section className="main-panel" id="top">
        <header className="topbar">
          <div className="breadcrumb">Your space <span>/</span> Today&apos;s digest</div>
          <button className="connect-button" onClick={() => {
            setNotice("Google sign-in will be connected in the next build step");
          }}>
            <Icon name="youtube" size={18} />Connect YouTube
          </button>
        </header>

        <div className="content-wrap" id="digest">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">A NOTE FOR TODAY</p>
              <h1>A little catch-up,<br className="mobile-break" /> <em>on your terms.</em></h1>
              <p className="welcome-subtitle">The good stuff from the people you follow, all in one calm place.</p>
            </div>
            <div className="digest-stamp"><span className="stamp-sun">✳</span><span>YOUR DAILY<br />PAUSE</span></div>
          </section>

          <section className="digest-overview" aria-label="Digest overview">
            <div className="overview-main"><span className="overview-icon"><Icon name="clock" size={18} /></span><div><strong>{videos.length} things to catch up on</strong><span>About {totalMinutes} minutes, then you&apos;re done.</span></div></div>
            <div className="overview-note"><span className="tiny-spark">✳</span> No endless feed. Just your picks.</div>
          </section>

          {activeVideo ? <section className="watch-layout" aria-label="Watch your digest">
            <div className="player-column">
              <div className="section-heading"><div><span className="section-kicker">UP NEXT, WHEN YOU&apos;RE READY</span><h2>Your watch space</h2></div><span className="current-count">{String(activePosition).padStart(2, "0")} <i>/</i> {String(sampleVideos.length).padStart(2, "0")}</span></div>
              <div className="player-frame">
                <iframe
                  key={activeVideo.id}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?rel=0`}
                  title={`${activeVideo.title} — YouTube video player`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="active-video-info">
                <div className="active-video-copy"><span className={`source-dot ${activeVideo.color}-dot`}>{activeVideo.mark}</span><div><h3>{activeVideo.title}</h3><p>{activeVideo.creator}<span className="meta-dot">·</span>{activeVideo.length}</p></div></div>
                <button className="watched-button" onClick={markWatched}><Icon name="check" size={17} />Mark watched</button>
              </div>
              <div className="reason-line"><span className="reason-star">✳</span> Why this is here <span className="reason-divider">·</span> {activeVideo.reason}</div>
            </div>

            <aside className="queue-panel">
              <div className="queue-title-row"><div><span className="section-kicker">A FINITE LITTLE LIST</span><h2>In your digest <span>{videos.length}</span></h2></div><button className="queue-more" aria-label="More digest options" onClick={() => setNotice("Digest options are coming soon")}>•••</button></div>
              <div className="filter-tabs" role="tablist" aria-label="Filter digest items">
                {(["All", "Videos", "Shorts"] as const).map((item) => <button key={item} role="tab" aria-selected={filter === item} className={filter === item ? "selected" : ""} onClick={() => setFilter(item)}>{item}</button>)}
              </div>
              <div className="queue-list">
                {visibleVideos.map((video) => <article key={video.id} className={`queue-item ${video.id === activeId ? "queue-item-active" : ""}`}>
                  <button className={`queue-thumb thumb-${video.color}`} onClick={() => setActiveId(video.id)} aria-label={`Play ${video.title}`}><span className="thumb-art">{video.mark}</span><span className="thumb-play"><Icon name="play" size={14} /></span><span className="duration">{video.length}</span></button>
                  <button className="queue-copy" onClick={() => setActiveId(video.id)}><strong>{video.title}</strong><span>{video.creator}</span><small>{video.reason}</small></button>
                  <button className="remove-item" onClick={() => removeVideo(video.id)} aria-label={`Remove ${video.title}`}><Icon name="close" size={16} /></button>
                </article>)}
                {visibleVideos.length === 0 && <div className="empty-filter">Nothing in this section today. That&apos;s a little more breathing room.</div>}
              </div>
              <div className="queue-footer"><div className="queue-progress"><span style={{ width: `${(completedCount / sampleVideos.length) * 100}%` }} /></div><span>{videos.length} items left in today&apos;s digest</span></div>
            </aside>
          </section> : <section className="finished-card"><span className="finished-icon">✳</span><p className="section-kicker">THAT&apos;S A WRAP</p><h2>You&apos;re all caught up.</h2><p>Your digest is finished for today. Take that time with you.</p><button onClick={() => { setVideos(sampleVideos); setActiveId(sampleVideos[0].id); setCompletedCount(0); setNotice("A fresh sample digest is ready"); }}>Start a fresh sample digest <Icon name="arrow" size={16} /></button></section>}

          <footer className="page-footer"><span>Made for a little more room in your day.</span><span>Videos play through <Icon name="youtube" size={15} /> YouTube</span></footer>
        </div>
      </section>

      {notice && <div className="toast" role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss message"><Icon name="close" size={16} /></button></div>}
      <div className="prototype-note">Prototype · sample digest content</div>
    </main>
  );
}
