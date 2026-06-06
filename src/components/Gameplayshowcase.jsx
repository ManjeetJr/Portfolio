import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EyebrowLabel, DisplayHeading, Section } from './UI';

// ── VIDEO DATA ────────────────────────────────────────────────
// Place your .mp4 files in /public/videos/
const VIDEOS = [
  {
    id: 1,
    title: '3D ENDLESS RUNNER',
    subtitle: 'Unreal Engine 5 · C++',
    desc: 'Gameplay showcase — player movement, obstacle systems and post-process visual effects.',
    src: '/videos/endless-runner.mp4',
    poster: '/videos/endless-runner-thumb.jpg',
    tag: 'GAMEPLAY',
    accent: '#00d4ff',
    duration: '0:32',
    index: '01',
  },
  {
    id: 2,
    title: 'ISLAND MAP MOBILE',
    subtitle: 'UE5 · Level Design',
    desc: 'Environment walkthrough — lighting, atmosphere and mobile-optimized asset streaming.',
    src: '/videos/island-map.mp4',
    poster: '/videos/island-map-thumb.jpg',
    tag: 'ENVIRONMENT',
    accent: '#34d399',
    duration: '0:45',
    index: '02',
  },
  {
    id: 3,
    title: 'FIRST 2D GAME',
    subtitle: 'C++ · Game Loop',
    desc: 'Core mechanics demo — collision detection, sprite animation and input handling.',
    src: '/videos/first-2d.mp4',
    poster: '/videos/first-2d-thumb.jpg',
    tag: 'MECHANICS',
    accent: '#7b2fff',
    duration: '0:28',
    index: '03',
  },
  {
    id: 4,
    title: 'BLUEPRINT SYSTEMS',
    subtitle: 'UE5 · Blueprint',
    desc: 'Visual scripting showcase — event graphs, UI logic and animation blueprints.',
    src: '/videos/blueprint.mp4',
    poster: '/videos/blueprint-thumb.jpg',
    tag: 'SYSTEMS',
    accent: '#ff3c3c',
    duration: '0:38',
    index: '04',
  },
];

// ── HELPERS ───────────────────────────────────────────────────
const fmt = (s) => {
  if (!s || isNaN(s)) return '0:00';
  return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;
};

// ── SVG ICONS ─────────────────────────────────────────────────
const PlayIcon = ({ size = 16, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3.5 2L14 8L3.5 14V2Z" fill={color} />
  </svg>
);
const PauseIcon = ({ size = 16, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <rect x="2.5" y="2" width="4" height="12" rx="1" fill={color} />
    <rect x="9.5" y="2" width="4" height="12" rx="1" fill={color} />
  </svg>
);
const VolumeIcon = ({ muted }) => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M1.5 5H4.5L8 2V13L4.5 10H1.5V5Z" fill="rgba(255,255,255,0.55)" />
    {!muted && <>
      <path d="M10 4.5C11 5.3 11.6 6.4 11.6 7.5S11 9.7 10 10.5" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M12 2.5C13.5 3.8 14.3 5.6 14.3 7.5S13.5 11.2 12 12.5" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" strokeLinecap="round" />
    </>}
    {muted && <path d="M10.5 5.5L13.5 8.5M13.5 5.5L10.5 8.5" stroke="rgba(255,60,60,0.8)" strokeWidth="1.3" strokeLinecap="round" />}
  </svg>
);
const ExpandIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M1 5V1H5M9 1H13V5M13 9V13H9M5 13H1V9" stroke="rgba(255,255,255,0.55)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CompressIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M4 1V4H1M13 4H10V1M10 13V10H13M1 10H4V13" stroke="rgba(255,255,255,0.55)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const NextIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 3L9 7L2 11V3Z" fill="rgba(255,255,255,0.55)" />
    <rect x="10" y="3" width="2" height="8" rx="1" fill="rgba(255,255,255,0.55)" />
  </svg>
);

// ── PROGRESS BAR ──────────────────────────────────────────────
function ProgressBar({ videoRef, accent, dragging, setDragging }) {
  const [pct, setPct]       = useState(0);
  const [hover, setHover]   = useState(false);
  const [hoverX, setHoverX] = useState(0);
  const [hoverT, setHoverT] = useState('');
  const barRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      if (!dragging) setPct((v.currentTime / v.duration) * 100 || 0);
    };
    v.addEventListener('timeupdate', onTime);
    return () => v.removeEventListener('timeupdate', onTime);
  }, [videoRef, dragging]);

  const calcPct = useCallback((clientX) => {
    const bar = barRef.current;
    if (!bar) return 0;
    const r = bar.getBoundingClientRect();
    return Math.max(0, Math.min(1, (clientX - r.left) / r.width));
  }, []);

  const seekTo = useCallback((clientX) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const p = calcPct(clientX);
    v.currentTime = p * v.duration;
    setPct(p * 100);
  }, [videoRef, calcPct]);

  const onMouseMove = useCallback((e) => {
    if (dragging) seekTo(e.clientX);
    const bar = barRef.current;
    if (!bar) return;
    const r   = bar.getBoundingClientRect();
    const p   = calcPct(e.clientX);
    const dur = videoRef.current?.duration || 0;
    setHoverX(((e.clientX - r.left) / r.width) * 100);
    setHoverT(fmt(p * dur));
  }, [dragging, seekTo, calcPct, videoRef]);

  // Global drag handling
  useEffect(() => {
    if (!dragging) return;
    const onMove = (e) => seekTo(e.touches ? e.touches[0].clientX : e.clientX);
    const onUp   = () => setDragging(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove);
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [dragging, seekTo, setDragging]);

  return (
    <div
      ref={barRef}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onMouseMove={onMouseMove}
      onMouseDown={(e) => { setDragging(true); seekTo(e.clientX); }}
      onTouchStart={(e) => { setDragging(true); seekTo(e.touches[0].clientX); }}
      style={{
        height: hover || dragging ? '5px' : '3px',
        background: 'rgba(255,255,255,0.12)',
        borderRadius: '99px',
        cursor: 'pointer',
        position: 'relative',
        transition: 'height 0.15s ease',
        userSelect: 'none',
      }}
    >
      {/* Filled track */}
      <div style={{
        position: 'absolute', top: 0, left: 0, bottom: 0,
        width: `${pct}%`, borderRadius: '99px',
        background: accent,
        boxShadow: `0 0 10px ${accent}77`,
        pointerEvents: 'none',
      }} />

      {/* Scrubber thumb */}
      <motion.div
        animate={{ scale: hover || dragging ? 1 : 0 }}
        transition={{ duration: 0.15 }}
        style={{
          position: 'absolute', top: '50%',
          left: `${pct}%`,
          transform: 'translate(-50%, -50%)',
          width: '13px', height: '13px', borderRadius: '50%',
          background: '#fff',
          boxShadow: `0 0 0 2px ${accent}, 0 0 12px ${accent}`,
          pointerEvents: 'none',
        }}
      />

      {/* Time tooltip on hover */}
      <AnimatePresence>
        {hover && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            style={{
              position: 'absolute', bottom: 'calc(100% + 8px)',
              left: `${hoverX}%`, transform: 'translateX(-50%)',
              background: 'rgba(0,0,0,0.85)',
              border: `1px solid ${accent}44`,
              padding: '3px 8px', borderRadius: '3px',
              fontFamily: 'var(--font-mono)', fontSize: '10px',
              color: accent, letterSpacing: '1px',
              pointerEvents: 'none', whiteSpace: 'nowrap',
            }}
          >
            {hoverT}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── CUSTOM CONTROLS BAR ───────────────────────────────────────
function ControlsBar({ videoRef, accent, isPlaying, onTogglePlay, onNext, hasNext }) {
  const [current,    setCurrent]    = useState(0);
  const [duration,   setDuration]   = useState(0);
  const [volume,     setVolume]     = useState(1);
  const [muted,      setMuted]      = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [dragging,   setDragging]   = useState(false);
  const [volHover,   setVolHover]   = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setCurrent(v.currentTime);
    const onMeta = () => setDuration(v.duration);
    const onFs   = () => setFullscreen(!!document.fullscreenElement);
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('loadedmetadata', onMeta);
    document.addEventListener('fullscreenchange', onFs);
    return () => {
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('loadedmetadata', onMeta);
      document.removeEventListener('fullscreenchange', onFs);
    };
  }, [videoRef]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      const v = videoRef.current;
      if (!v) return;
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space')      { e.preventDefault(); onTogglePlay(); }
      if (e.code === 'ArrowRight') { v.currentTime = Math.min(v.duration, v.currentTime + 5); }
      if (e.code === 'ArrowLeft')  { v.currentTime = Math.max(0, v.currentTime - 5); }
      if (e.code === 'KeyM')       { toggleMute(); }
      if (e.code === 'KeyF')       { toggleFullscreen(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onTogglePlay, videoRef]);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const setVol = (val) => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = val;
    setVolume(val);
    setMuted(val === 0);
    v.muted = val === 0;
  };

  const toggleFullscreen = () => {
    const el = videoRef.current?.closest('[data-player]');
    if (!el) return;
    if (!document.fullscreenElement) el.requestFullscreen?.();
    else document.exitFullscreen?.();
  };

  const iconBtn = (onClick, children, title) => (
    <motion.button
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      title={title}
      style={{
        background: 'none', border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '6px', borderRadius: '4px',
        transition: 'background 0.15s',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
      onMouseLeave={e => e.currentTarget.style.background = 'none'}
    >
      {children}
    </motion.button>
  );

  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
      padding: '32px 16px 14px',
    }}>
      {/* Progress */}
      <div style={{ marginBottom: '10px', padding: '0 2px' }}>
        <ProgressBar videoRef={videoRef} accent={accent} dragging={dragging} setDragging={setDragging} />
      </div>

      {/* Row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>

        {/* Play / Pause */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
          onClick={onTogglePlay}
          style={{
            width: '34px', height: '34px', flexShrink: 0,
            border: `1px solid ${accent}55`,
            background: `${accent}20`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', borderRadius: '4px',
          }}
        >
          {isPlaying
            ? <PauseIcon size={13} color={accent} />
            : <PlayIcon  size={13} color={accent} />}
        </motion.button>

        {/* Next clip */}
        {hasNext && iconBtn(onNext, <NextIcon />, 'Next clip')}

        {/* Time */}
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(255,255,255,0.55)', letterSpacing: '1px', marginLeft: '4px', flexShrink: 0 }}>
          {fmt(current)}
          <span style={{ color: 'rgba(255,255,255,0.25)', margin: '0 3px' }}>/</span>
          {fmt(duration)}
        </span>

        <div style={{ flex: 1 }} />

        {/* Volume */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '6px', position: 'relative' }}
          onMouseEnter={() => setVolHover(true)}
          onMouseLeave={() => setVolHover(false)}
        >
          {iconBtn(toggleMute, <VolumeIcon muted={muted || volume === 0} />, muted ? 'Unmute' : 'Mute')}
          <AnimatePresence>
            {volHover && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: '64px' }}
                exit={{ opacity: 0, width: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <input
                  type="range" min={0} max={1} step={0.02}
                  value={muted ? 0 : volume}
                  onChange={e => setVol(parseFloat(e.target.value))}
                  style={{ width: '64px', height: '3px', cursor: 'pointer', accentColor: accent, display: 'block' }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Fullscreen */}
        {iconBtn(toggleFullscreen, fullscreen ? <CompressIcon /> : <ExpandIcon />, 'Fullscreen')}
      </div>
    </div>
  );
}

// ── SIDEBAR THUMBNAIL ──────────────────────────────────────────
function SidebarItem({ v, isActive, onClick }) {
  const [hov, setHov] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      animate={{ background: isActive || hov ? 'rgba(255,255,255,0.04)' : 'transparent' }}
      style={{
        width: '100%', padding: 0,
        border: 'none', borderBottom: '1px solid var(--border)',
        cursor: 'pointer', textAlign: 'left',
        position: 'relative', overflow: 'hidden', display: 'block',
      }}
    >
      {/* Active accent strip */}
      <motion.div
        animate={{ scaleY: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: '2px',
          background: v.accent, boxShadow: `0 0 10px ${v.accent}`,
          transformOrigin: 'top',
        }}
      />

      {/* Thumbnail */}
      <div style={{ position: 'relative', aspectRatio: '16/9', background: '#000', overflow: 'hidden' }}>
        {v.poster
          ? <img
              src={v.poster} alt={v.title}
              style={{
                width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                opacity: isActive ? 0.9 : hov ? 0.7 : 0.5,
                transition: 'opacity 0.25s, transform 0.4s',
                transform: hov && !isActive ? 'scale(1.04)' : 'scale(1)',
              }}
            />
          : <div style={{ width: '100%', height: '100%', background: `${v.accent}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <PlayIcon size={18} color={v.accent} />
            </div>
        }

        {/* Hover play overlay */}
        <AnimatePresence>
          {hov && !isActive && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)' }}
            >
              <div style={{ width: '30px', height: '30px', border: `1px solid ${v.accent}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${v.accent}22` }}>
                <PlayIcon size={11} color={v.accent} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Now playing badge */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              style={{
                position: 'absolute', top: '7px', left: '7px',
                display: 'flex', alignItems: 'center', gap: '5px',
                background: 'rgba(0,0,0,0.75)', padding: '3px 8px',
                border: `1px solid ${v.accent}55`,
              }}
            >
              {/* Animated bars */}
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '10px' }}>
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    animate={{ height: ['40%', '100%', '60%', '80%', '40%'] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
                    style={{ width: '2px', background: v.accent, borderRadius: '1px' }}
                  />
                ))}
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', letterSpacing: '2px', color: v.accent }}>NOW PLAYING</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Duration */}
        <span style={{
          position: 'absolute', bottom: '6px', right: '7px',
          fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '1px',
          color: '#fff', background: 'rgba(0,0,0,0.72)', padding: '2px 6px',
        }}>
          {v.duration}
        </span>

        {/* Active border frame */}
        {isActive && <div style={{ position: 'absolute', inset: 0, border: `1px solid ${v.accent}44` }} />}
      </div>

      {/* Text */}
      <div style={{ padding: '11px 14px 13px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '2px', color: isActive ? v.accent : 'var(--muted)', transition: 'color 0.2s' }}>
            {v.tag}
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(255,255,255,0.2)' }}>
            {v.index}
          </span>
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '13px', letterSpacing: '2px', color: isActive ? '#fff' : 'var(--off-white)', lineHeight: 1.2, marginBottom: '3px', transition: 'color 0.2s' }}>
          {v.title}
        </div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'var(--muted)', lineHeight: 1.4 }}>
          {v.subtitle}
        </div>
      </div>
    </motion.button>
  );
}

// ── MAIN COMPONENT ────────────────────────────────────────────
export default function GameplayShowcase() {
  const [activeIdx,    setActiveIdx]    = useState(0);
  const [isPlaying,    setIsPlaying]    = useState(false);
  const [isLoading,    setIsLoading]    = useState(false);
  const [ctrlVisible,  setCtrlVisible]  = useState(true);
  const [transitioning,setTransitioning]= useState(false);
  const videoRef  = useRef(null);
  const hideTimer = useRef(null);
  const active    = VIDEOS[activeIdx];

  // Switch clip
  const switchClip = useCallback((idx) => {
    if (idx === activeIdx) return;
    setTransitioning(true);
    setTimeout(() => {
      setActiveIdx(idx);
      setIsPlaying(false);
      setIsLoading(true);
      setCtrlVisible(true);
      setTransitioning(false);
    }, 220);
  }, [activeIdx]);

  // Load new video
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.pause(); v.load();
    setIsPlaying(false);
    setIsLoading(true);
  }, [activeIdx]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play().catch(() => {}); setIsPlaying(true); }
    else          { v.pause(); setIsPlaying(false); }
  }, []);

  // Controls auto-hide
  const showControls = useCallback(() => {
    setCtrlVisible(true);
    clearTimeout(hideTimer.current);
    if (isPlaying) {
      hideTimer.current = setTimeout(() => setCtrlVisible(false), 3000);
    }
  }, [isPlaying]);

  useEffect(() => { showControls(); }, [isPlaying]);
  useEffect(() => () => clearTimeout(hideTimer.current), []);

  return (
    <Section style={{ padding: '0 40px 120px' }}>

      {/* ── Header ───────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ marginBottom: '36px' }}
      >
        <EyebrowLabel>GAMEPLAY SHOWCASE</EyebrowLabel>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
          <DisplayHeading size="clamp(26px,4vw,50px)">
            IN-ENGINE<br />
            <span style={{ color: 'var(--accent)' }}>FOOTAGE</span>
          </DisplayHeading>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--muted)' }}>
              {VIDEOS.length} CLIPS
            </span>
            <div style={{ display: 'flex', gap: '4px' }}>
              {VIDEOS.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => switchClip(i)}
                  animate={{ width: i === activeIdx ? '24px' : '6px', background: i === activeIdx ? active.accent : 'rgba(255,255,255,0.15)' }}
                  transition={{ duration: 0.3 }}
                  style={{ height: '6px', borderRadius: '3px', border: 'none', cursor: 'pointer', padding: 0 }}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Player + Sidebar ─────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 268px',
          border: '1px solid var(--border)',
          overflow: 'hidden',
        }}
      >
        {/* ── MAIN PLAYER ────────────────────────────── */}
        <div style={{ position: 'relative', background: '#000', display: 'flex', flexDirection: 'column' }}>
          {/* Accent top bar */}
          <motion.div
            key={active.accent}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: '2px', zIndex: 4,
              background: active.accent,
              boxShadow: `0 0 20px ${active.accent}88`,
              transformOrigin: 'left',
            }}
          />

          {/* Video */}
          <div
            data-player
            style={{ position: 'relative', aspectRatio: '16/9', cursor: isPlaying ? (ctrlVisible ? 'default' : 'none') : 'pointer', overflow: 'hidden' }}
            onMouseMove={showControls}
            onMouseEnter={showControls}
            onMouseLeave={() => { if (isPlaying) setCtrlVisible(false); }}
            onClick={togglePlay}
          >
            {/* Clip transition overlay */}
            <AnimatePresence>
              {transitioning && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  style={{ position: 'absolute', inset: 0, background: '#000', zIndex: 10 }}
                />
              )}
            </AnimatePresence>

            <video
              ref={videoRef}
              src={active.src}
              poster={active.poster}
              preload="metadata"
              playsInline
              onCanPlay={() => setIsLoading(false)}
              onEnded={() => {
                setIsPlaying(false);
                setCtrlVisible(true);
                // Auto advance to next clip
                if (activeIdx < VIDEOS.length - 1) {
                  setTimeout(() => switchClip(activeIdx + 1), 800);
                }
              }}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />

            {/* Loading */}
            <AnimatePresence>
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '14px', zIndex: 5 }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
                    style={{ width: '30px', height: '30px', border: `2px solid ${active.accent}33`, borderTopColor: active.accent, borderRadius: '50%' }}
                  />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'rgba(255,255,255,0.4)' }}>
                    LOADING
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Big play button */}
            <AnimatePresence>
              {!isPlaying && !isLoading && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    position: 'absolute', inset: 0, zIndex: 3,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(0,0,0,0.38)', pointerEvents: 'none',
                  }}
                >
                  <motion.div
                    initial={{ scale: 0.85 }} animate={{ scale: 1 }}
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    style={{
                      width: '70px', height: '70px', borderRadius: '50%',
                      border: `1.5px solid ${active.accent}`,
                      background: `${active.accent}18`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: `0 0 50px ${active.accent}44, 0 0 20px ${active.accent}22`,
                    }}
                  >
                    <PlayIcon size={22} color={active.accent} />
                  </motion.div>
                  <motion.span
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '4px', color: 'rgba(255,255,255,0.5)', marginTop: '16px' }}
                  >
                    CLICK TO PLAY
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Controls */}
            <AnimatePresence>
              {(ctrlVisible || !isPlaying) && !isLoading && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  style={{ position: 'absolute', inset: 0, zIndex: 4 }}
                  onClick={e => e.stopPropagation()}
                >
                  <ControlsBar
                    videoRef={videoRef}
                    accent={active.accent}
                    isPlaying={isPlaying}
                    onTogglePlay={togglePlay}
                    onNext={() => switchClip(activeIdx + 1)}
                    hasNext={activeIdx < VIDEOS.length - 1}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Info bar below video */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              style={{
                padding: '18px 22px',
                background: 'var(--surface)',
                borderTop: '1px solid var(--border)',
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap', flex: 1,
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: active.accent }}>
                    {active.tag}
                  </span>
                  <span style={{ width: '1px', height: '10px', background: 'var(--border)' }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1px' }}>
                    {active.duration}
                  </span>
                  <span style={{ width: '1px', height: '10px', background: 'var(--border)' }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1px' }}>
                    {active.index} / {String(VIDEOS.length).padStart(2, '0')}
                  </span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(16px,2vw,22px)', letterSpacing: '3px', color: 'var(--white)', lineHeight: 1, marginBottom: '7px' }}>
                  {active.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
                  {active.desc}
                </p>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: 'rgba(255,255,255,0.25)', flexShrink: 0, paddingTop: '2px' }}>
                {active.subtitle}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── SIDEBAR ──────────────────────────────────── */}
        <div style={{
          background: 'var(--bg2)',
          borderLeft: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column',
          maxHeight: '600px',
        }}>
          {/* Header */}
          <div style={{
            padding: '14px 18px',
            borderBottom: '1px solid var(--border)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--muted)' }}>
              ALL CLIPS
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.2)' }}>
              {activeIdx + 1}/{VIDEOS.length}
            </span>
          </div>

          {/* List */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {VIDEOS.map((v, i) => (
              <SidebarItem
                key={v.id}
                v={v}
                isActive={i === activeIdx}
                onClick={() => switchClip(i)}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Keyboard hints ────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        style={{ display: 'flex', gap: '16px', marginTop: '14px', flexWrap: 'wrap', alignItems: 'center' }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '2px', color: 'rgba(255,255,255,0.2)' }}>SHORTCUTS</span>
        {[['SPACE','Play/Pause'],['← →','Seek 5s'],['M','Mute'],['F','Fullscreen']].map(([k, l]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', padding: '2px 7px', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.35)', letterSpacing: '1px' }}>
              {k}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(255,255,255,0.2)', letterSpacing: '1px' }}>
              {l}
            </span>
          </div>
        ))}
      </motion.div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="1fr 268px"] { grid-template-columns: 1fr !important; }
        }
        video::-webkit-media-controls { display: none !important; }
        video::-webkit-media-controls-enclosure { display: none !important; }
      `}</style>
    </Section>
  );
}