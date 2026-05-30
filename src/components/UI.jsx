import { motion } from 'framer-motion';

/* ── Page wrapper with fade transition ─────────────────────── */
export function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.55, ease: [0.16,1,0.3,1] }}
      style={{ position: 'relative', zIndex: 1 }}
    >
      {children}
    </motion.div>
  );
}

/* ── Cinematic section label ───────────────────────────────── */
export function EyebrowLabel({ children, color = 'var(--accent)' }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '10px',
      fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px',
      color, textTransform: 'uppercase', marginBottom: '16px',
    }}>
      <span style={{ display: 'block', width: '24px', height: '1px', background: color }} />
      {children}
    </div>
  );
}

/* ── Glitch display heading ────────────────────────────────── */
export function DisplayHeading({ children, size = 'clamp(48px,8vw,100px)', style = {} }) {
  return (
    <h1 style={{
      fontFamily: 'var(--font-display)',
      fontSize: size,
      letterSpacing: '4px',
      lineHeight: 0.95,
      color: 'var(--white)',
      textTransform: 'uppercase',
      ...style,
    }}>
      {children}
    </h1>
  );
}

/* ── Body text ─────────────────────────────────────────────── */
export function BodyText({ children, muted = false, style = {} }) {
  return (
    <p style={{
      fontFamily: 'var(--font-body)',
      fontSize: 'clamp(15px,1.4vw,18px)',
      fontWeight: 400,
      lineHeight: 1.75,
      color: muted ? 'var(--muted)' : 'var(--off-white)',
      ...style,
    }}>
      {children}
    </p>
  );
}

/* ── Primary CTA button ────────────────────────────────────── */
export function BtnPrimary({ children, href, onClick, style = {} }) {
  const props = {
    style: {
      display: 'inline-flex', alignItems: 'center', gap: '10px',
      padding: '14px 32px',
      background: 'var(--accent)',
      color: '#000',
      fontFamily: 'var(--font-mono)',
      fontSize: '12px', fontWeight: 700, letterSpacing: '2px',
      border: 'none', cursor: 'pointer',
      boxShadow: '0 0 30px var(--glow-blue)',
      transition: 'all 0.25s ease',
      textDecoration: 'none',
      ...style,
    },
    whileHover: { scale: 1.03, boxShadow: '0 0 50px rgba(0,212,255,0.4)' },
    whileTap:   { scale: 0.98 },
  };
  if (href) return <motion.a href={href} target="_blank" rel="noreferrer" {...props}>{children}</motion.a>;
  return <motion.button onClick={onClick} {...props}>{children}</motion.button>;
}

/* ── Outline button ────────────────────────────────────────── */
export function BtnOutline({ children, href, onClick, style = {} }) {
  const props = {
    style: {
      display: 'inline-flex', alignItems: 'center', gap: '10px',
      padding: '13px 30px',
      background: 'transparent',
      color: 'var(--off-white)',
      fontFamily: 'var(--font-mono)',
      fontSize: '12px', letterSpacing: '2px',
      border: '1px solid var(--border-hi)', cursor: 'pointer',
      transition: 'all 0.25s ease',
      textDecoration: 'none',
      ...style,
    },
    whileHover: { borderColor: 'var(--accent)', color: 'var(--accent)', scale: 1.02 },
    whileTap:   { scale: 0.98 },
  };
  if (href) return <motion.a href={href} target="_blank" rel="noreferrer" {...props}>{children}</motion.a>;
  return <motion.button onClick={onClick} {...props}>{children}</motion.button>;
}

/* ── Horizontal divider ────────────────────────────────────── */
export function Divider({ accent = false }) {
  return (
    <div style={{
      width: '100%', height: '1px',
      background: accent
        ? 'linear-gradient(90deg, var(--accent), transparent)'
        : 'var(--border)',
      margin: '60px 0',
    }} />
  );
}

/* ── Section container ─────────────────────────────────────── */
export function Section({ children, style = {} }) {
  return (
    <section style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 40px',
      ...style,
    }}>
      {children}
    </section>
  );
}

/* ── Stagger container ─────────────────────────────────────── */
export const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16,1,0.3,1] } },
};