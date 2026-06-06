import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EyebrowLabel, DisplayHeading, Section } from './UI';

// ── VIDEO DATA ───────────────────────────────────────────────
// Replace src paths with your actual .mp4 files in /public/videos/
const VIDEOS = [
  {
    id: 1,
    title: '3D ENDLESS RUNNER',
    subtitle: 'Unreal Engine 5 · C++',
    desc: 'Gameplay showcase — player movement, obstacle systems and post-process effects.',
    src: '/videos/endless-runner.mp4',
    poster: '/videos/endless-runner-thumb.jpg',
    tag: 'GAMEPLAY',
    accentColor: '#00d4ff',
    duration: '0:32',
  },
  {
    id: 2,
    title: 'ISLAND MAP MOBILE',
    subtitle: 'UE5 · Level Design',
    desc: 'Environment walkthrough — lighting, atmosphere and mobile-optimized asset streaming.',
    src: '/videos/island-map.mp4',
    poster: '/videos/island-map-thumb.jpg',
    tag: 'ENVIRONMENT',
    accentColor: '#34d399',
    duration: '0:45',
  },
  {
    id: 3,
    title: 'FIRST 2D GAME',
    subtitle: 'C++ · Game Loop',
    desc: 'Core mechanics demo — collision detection, sprite animation and input handling.',
    src: '/videos/first-2d.mp4',
    poster: '/videos/first-2d-thumb.jpg',
    tag: 'MECHANICS',
    accentColor: '#7b2fff',
    duration: '0:28',
  },
  {
    id: 4,
    title: 'BLUEPRINT SYSTEMS',
    subtitle: 'UE5 · Blueprint',
    desc: 'Visual scripting showcase — event graphs, UI logic and animation blueprints.',
    src: '/videos/blueprint.mp4',
    poster: '/videos/blueprint-thumb.jpg',
    tag: 'SYSTEMS',
    accentColor: '#ff3c3c',
    duration: '0:38',
  },
];

// ── FORMAT TIME ──────────────────────────────────────────────
function fmtTime(s) {
  if (isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

// ── CUSTOM VIDEO CONTROLS ────────────────────────────────────
function Controls({ videoRef, accentColor, isPlaying, onTogglePlay }) {
  const [progress,  setProgress]  = useState(0);
  const [volume,    setVolume]    = useState(1);
  const [muted,     setMuted]     = useState(false);
  const [duration,  setDuration]  = useState(0);
  const [current,   setCurrent]   = useState(0);
  const [fullscreen,setFullscreen]= useState(false);
  const [dragging,  setDragging]  = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      if (!dragging) {
        setCurrent(v.currentTime);
        setProgress((v.currentTime / v.duration) * 100 || 0);
      }
    };
    const onMeta = () => setDuration(v.duration);
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('loadedmetadata', onMeta);
    return () => { v.removeEventListener('timeupdate', onTime); v.removeEventListener('loadedmetadata', onMeta); };
  }, [videoRef, dragging]);

  // Seek on progress bar click/drag
  const seek = useCallback((e) => {
    const bar  = progressRef.current;
    const v    = videoRef.current;
    if (!bar || !v) return;
    const rect = bar.getBoundingClientRect();
    const pct  = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    v.currentTime = pct * v.duration;
    setProgress(pct * 100);
    setCurrent(pct * v.duration);
  }, [videoRef]);

  const handleMouseMove = useCallback((e) => {
    if (!dragging) return;
    seek(e);
  }, [dragging, seek]);

  useEffect(() => {
    if (!dragging) return;
    const up = () => setDragging(false);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', up);
    window.addEventListener('touchend', up);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('touchend', up);
    };
  }, [dragging, handleMouseMove]);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const changeVolume = (e) => {
    const v = videoRef.current;
    if (!v) return;
    const val = parseFloat(e.target.value);
    v.volume = val;
    setVolume(val);
    setMuted(val === 0);
    v.muted = val === 0;
  };

  const toggleFullscreen = () => {
    const el = videoRef.current?.parentElement;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.();
      setFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setFullscreen(false);
    }
  };

  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      background: 'linear-gradient(transparent, rgba(0,0,0,0.92))',
      padding: '40px 20px 16px',
    }}>
      {/* Progress bar */}
      <div
        ref={progressRef}
        onMouseDown={(e) => { setDragging(true); seek(e); }}
        onTouchStart={(e) => { setDragging(true); seek(e.touches[0]); }}
        style={{
          height: '3px', background: 'rgba(255,255,255,0.15)',
          borderRadius: '99px', cursor: 'pointer',
          marginBottom: '12px', position: 'relative',
        }}
      >
        {/* Buffered look */}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.06)', borderRadius: '99px' }} />
        {/* Filled */}
        <motion.div
          style={{
            position: 'absolute', top: 0, left: 0, bottom: 0,
            width: `${progress}%`, borderRadius: '99px',
            background: accentColor,
            boxShadow: `0 0 8px ${accentColor}88`,
          }}
        />
        {/* Scrubber thumb */}
        <motion.div
          style={{
            position: 'absolute', top: '50%',
            left: `${progress}%`,
            transform: 'translate(-50%, -50%)',
            width: '12px', height: '12px', borderRadius: '50%',
            background: accentColor,
            boxShadow: `0 0 10px ${accentColor}`,
            cursor: 'grab',
          }}
          whileHover={{ scale: 1.4 }}
          whileTap={{ scale: 1.2 }}
        />
      </div>

      {/* Controls row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Play / Pause */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          onClick={onTogglePlay}
          style={{
            width: '36px', height: '36px',
            border: `1px solid ${accentColor}55`,
            background: `${accentColor}18`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', flexShrink: 0,
            color: accentColor,
          }}
        >
          {isPlaying
            ? <PauseIcon size={14} />
            : <PlayIcon size={14} />}
        </motion.button>

        {/* Time */}
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(255,255,255,0.6)', letterSpacing: '1px', flexShrink: 0 }}>
          {fmtTime(current)} / {fmtTime(duration)}
        </span>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Volume */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleMute}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.6)', lineHeight: 1 }}
          >
            {muted || volume === 0 ? <MuteIcon /> : <VolumeIcon />}
          </motion.button>
          <input
            type="range" min="0" max="1" step="0.05"
            value={muted ? 0 : volume}
            onChange={changeVolume}
            style={{
              width: '60px', height: '3px', cursor: 'pointer',
              accentColor,
            }}
          />
        </div>

        {/* Fullscreen */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleFullscreen}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.6)', lineHeight: 1, marginLeft: '4px' }}
        >
          {fullscreen ? <CompressIcon /> : <ExpandIcon />}
        </motion.button>
      </div>
    </div>
  );
}

// ── MAIN COMPONENT ───────────────────────────────────────────
export default function GameplayShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const videoRef   = useRef(null);
  const hideTimer  = useRef(null);
  const active     = VIDEOS[activeIdx];

  // Reset on video change
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.load();
    setIsPlaying(false);
    setIsLoading(true);
  }, [activeIdx]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setIsPlaying(true); }
    else          { v.pause(); setIsPlaying(false); }
  }, []);

  // Auto-hide controls
  const revealControls = () => {
    setShowControls(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 2800);
  };
  useEffect(() => () => clearTimeout(hideTimer.current), []);

  return (
    <Section style={{ padding: '0 40px 120px' }}>
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ marginBottom: '40px' }}
      >
        <EyebrowLabel>GAMEPLAY SHOWCASE</EyebrowLabel>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
          <DisplayHeading size="clamp(28px,4vw,52px)">
            IN-ENGINE<br />
            <span style={{ color: 'var(--accent)' }}>FOOTAGE</span>
          </DisplayHeading>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--muted)' }}>
            {VIDEOS.length} CLIPS AVAILABLE
          </span>
        </div>
      </motion.div>

      {/* Main layout: featured + sidebar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 280px',
          gap: '2px',
          border: '1px solid var(--border)',
        }}
      >
        {/* ── FEATURED PLAYER ─────────────────────────── */}
        <div style={{ position: 'relative', background: '#000', overflow: 'hidden' }}>
          {/* Top accent bar */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: active.accentColor, zIndex: 3, boxShadow: `0 0 20px ${active.accentColor}` }} />

          {/* Video element */}
          <div
            style={{ position: 'relative', aspectRatio: '16/9', cursor: 'pointer' }}
            onMouseMove={revealControls}
            onMouseEnter={revealControls}
            onMouseLeave={() => { if (isPlaying) setShowControls(false); }}
            onClick={togglePlay}
          >
            <video
              ref={videoRef}
              src={active.src}
              poster={active.poster}
              preload="metadata"
              playsInline
              onCanPlay={() => setIsLoading(false)}
              onEnded={() => setIsPlaying(false)}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />

            {/* Loading spinner */}
            <AnimatePresence>
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', zIndex: 2 }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    style={{ width: '32px', height: '32px', border: `2px solid ${active.accentColor}33`, borderTopColor: active.accentColor, borderRadius: '50%' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Big play button (shown when paused) */}
            <AnimatePresence>
              {!isPlaying && !isLoading && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    position: 'absolute', inset: 0,
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(0,0,0,0.45)',
                    zIndex: 2, pointerEvents: 'none',
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    style={{
                      width: '72px', height: '72px',
                      border: `1.5px solid ${active.accentColor}`,
                      borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: `0 0 40px ${active.accentColor}44`,
                      background: `${active.accentColor}14`,
                      pointerEvents: 'all',
                    }}
                  >
                    <PlayIcon size={22} color={active.accentColor} />
                  </motion.div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'rgba(255,255,255,0.6)', marginTop: '16px' }}>
                    CLICK TO PLAY
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Custom controls overlay */}
            <AnimatePresence>
              {(showControls || !isPlaying) && !isLoading && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: isPlaying ? 'none' : 'all' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div style={{ pointerEvents: 'all' }}>
                    <Controls
                      videoRef={videoRef}
                      accentColor={active.accentColor}
                      isPlaying={isPlaying}
                      onTogglePlay={togglePlay}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Video info bar */}
          <div style={{
            padding: '20px 24px',
            background: 'var(--surface)',
            borderTop: '1px solid var(--border)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap',
          }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: active.accentColor, marginBottom: '6px' }}>
                {active.tag} · {active.duration}
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(18px,2.5vw,26px)', letterSpacing: '3px', color: 'var(--white)', lineHeight: 1, marginBottom: '8px' }}>
                {active.title}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6 }}>
                {active.desc}
              </p>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: 'var(--muted)', flexShrink: 0, paddingTop: '4px' }}>
              {active.subtitle}
            </span>
          </div>
        </div>

        {/* ── THUMBNAIL SIDEBAR ───────────────────────── */}
        <div style={{ background: 'var(--bg2)', borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
          {/* Sidebar header */}
          <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--muted)' }}>
              ALL CLIPS
            </span>
          </div>

          {/* Thumbnail list */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {VIDEOS.map((v, i) => {
              const isActive = i === activeIdx;
              return (
                <motion.button
                  key={v.id}
                  onClick={() => setActiveIdx(i)}
                  whileHover={{ background: 'rgba(255,255,255,0.04)' }}
                  style={{
                    width: '100%', display: 'flex', flexDirection: 'column', gap: '0',
                    padding: '0', background: isActive ? 'rgba(255,255,255,0.04)' : 'transparent',
                    border: 'none', borderBottom: '1px solid var(--border)',
                    cursor: 'pointer', textAlign: 'left',
                    position: 'relative', overflow: 'hidden',
                  }}
                >
                  {/* Active left border */}
                  <motion.div
                    animate={{ scaleY: isActive ? 1 : 0 }}
                    style={{
                      position: 'absolute', left: 0, top: 0, bottom: 0, width: '2px',
                      background: v.accentColor,
                      boxShadow: `0 0 8px ${v.accentColor}`,
                      transformOrigin: 'top',
                    }}
                  />

                  {/* Thumbnail */}
                  <div style={{ position: 'relative', aspectRatio: '16/9', background: '#000', overflow: 'hidden' }}>
                    {v.poster
                      ? <img src={v.poster} alt={v.title} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: isActive ? 0.8 : 0.55, transition: 'opacity 0.3s' }} />
                      : <div style={{ width: '100%', height: '100%', background: v.accentColor + '18', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <PlayIcon size={16} color={v.accentColor} />
                        </div>
                    }
                    {/* Play overlay */}
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: isActive ? 0 : 0.7, transition: 'opacity 0.2s' }}>
                      <div style={{ width: '28px', height: '28px', border: `1px solid ${v.accentColor}88`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.4)' }}>
                        <PlayIcon size={10} color={v.accentColor} />
                      </div>
                    </div>
                    {/* Duration badge */}
                    <span style={{ position: 'absolute', bottom: '6px', right: '6px', fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '1px', color: '#fff', background: 'rgba(0,0,0,0.7)', padding: '2px 6px' }}>
                      {v.duration}
                    </span>
                    {/* Active indicator */}
                    {isActive && (
                      <div style={{ position: 'absolute', inset: 0, border: `1px solid ${v.accentColor}55` }} />
                    )}
                  </div>

                  {/* Text info */}
                  <div style={{ padding: '12px 14px 14px' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '2px', color: isActive ? v.accentColor : 'var(--muted)', marginBottom: '4px' }}>
                      {v.tag}
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '14px', letterSpacing: '2px', color: isActive ? 'var(--white)' : 'var(--off-white)', lineHeight: 1.2, marginBottom: '4px' }}>
                      {v.title}
                    </div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'var(--muted)', lineHeight: 1.4 }}>
                      {v.subtitle}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Keyboard hint */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        style={{ display: 'flex', gap: '20px', marginTop: '16px', flexWrap: 'wrap' }}
      >
        {[['SPACE', 'PLAY / PAUSE'], ['←→', 'SEEK'], ['M', 'MUTE'], ['F', 'FULLSCREEN']].map(([key, label]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', padding: '2px 8px', border: '1px solid var(--border)', color: 'var(--muted)', letterSpacing: '1px' }}>
              {key}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.25)', letterSpacing: '2px' }}>
              {label}
            </span>
          </div>
        ))}
      </motion.div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="1fr 280px"] { grid-template-columns: 1fr !important; }
          div[style*="borderLeft: '1px solid var(--border)'"] { border-left: none !important; border-top: 1px solid var(--border) !important; }
        }
      `}</style>
    </Section>
  );
}

// ── SVG Icons ────────────────────────────────────────────────
function PlayIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M4 2.5L13 8L4 13.5V2.5Z" fill={color} />
    </svg>
  );
}
function PauseIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="3" y="2" width="4" height="12" fill={color} />
      <rect x="9" y="2" width="4" height="12" fill={color} />
    </svg>
  );
}
function VolumeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 5.5H5L9 2.5V13.5L5 10.5H2V5.5Z" fill="rgba(255,255,255,0.6)" />
      <path d="M11 5C12.1 5.8 12.8 7 12.8 8.3C12.8 9.6 12.1 10.7 11 11.5" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
function MuteIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 5.5H5L9 2.5V13.5L5 10.5H2V5.5Z" fill="rgba(255,255,255,0.4)" />
      <path d="M11 6L14 10M14 6L11 10" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
function ExpandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 6V2H6M10 2H14V6M14 10V14H10M6 14H2V10" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function CompressIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M5 2V5H2M14 5H11V2M11 14V11H14M2 11H5V14" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}