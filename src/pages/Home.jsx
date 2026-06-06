import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import GameplayShowcase from '../components/GameplayShowcase.jsx';
import {
  PageWrapper, EyebrowLabel, DisplayHeading,
  BodyText, BtnPrimary, BtnOutline,
  Section, staggerContainer, fadeUp,
} from '../components/UI';
import { META, PROJECTS, SKILLS } from '../data';

/* ── Role cycler with animated underline ─────────────────── */
function RoleCycler() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % META.roles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={idx}
        initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
        animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
        exit={{   opacity: 0, clipPath: 'inset(0 0 0 100%)' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          color: 'var(--accent)',
          display: 'inline-block',
          whiteSpace: 'nowrap',
        }}
      >
        {META.roles[idx]}
      </motion.span>
    </AnimatePresence>
  );
}

/* ── Animated counter ────────────────────────────────────── */
function Counter({ to, suffix = '' }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.ceil(to / 40);
    const t = setInterval(() => {
      start += step;
      if (start >= to) { setVal(to); clearInterval(t); }
      else setVal(start);
    }, 30);
    return () => clearInterval(t);
  }, [to]);
  return <>{val}{suffix}</>;
}

const STATS = [
  { value: 4,   suffix: '+', label: 'PROJECTS SHIPPED' },
  { value: 'UE5',            label: 'PRIMARY ENGINE'    },
  { value: 'C++',            label: 'CORE LANGUAGE'     },
  { value: 'FRONTEND',       label: 'DEVELOPER'         },
];

/* ── Vertical marquee ticker ─────────────────────────────── */
const TICKER_ITEMS = ['UNREAL ENGINE 5', 'C++ SYSTEMS', 'BLUEPRINT', '3D WORLDS', 'GAMEPLAY', 'UX DESIGN', 'CTF HACKER', 'REACT DEV'];

function VerticalTicker() {
  return (
    <div style={{
      position: 'absolute', right: '0', top: 0, bottom: 0,
      width: '40px', overflow: 'hidden',
      borderLeft: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center',
    }}
      className="hide-mobile"
    >
      <motion.div
        animate={{ y: ['0%', '-50%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        style={{ display: 'flex', flexDirection: 'column', gap: '28px', paddingBlock: '14px' }}
      >
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-mono)', fontSize: '9px',
            letterSpacing: '3px', color: 'var(--muted)',
            writingMode: 'vertical-rl', textOrientation: 'mixed',
            whiteSpace: 'nowrap',
          }}>
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ── Horizontal scan line decoration ─────────────────────── */
function ScanLine() {
  return (
    <motion.div
      animate={{ scaleX: [0, 1], opacity: [0, 0.4, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
      style={{
        position: 'absolute', left: 0, right: '40px',
        height: '1px', background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
        transformOrigin: 'left', pointerEvents: 'none',
        top: '60%',
      }}
      className="hide-mobile"
    />
  );
}

/* ── Hero number decoration ───────────────────────────────── */
function HeroIndex() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      style={{
        position: 'absolute', bottom: '40px', right: '60px',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(100px, 18vw, 200px)',
        color: 'rgba(255,255,255,0.025)',
        lineHeight: 1, userSelect: 'none', pointerEvents: 'none',
        letterSpacing: '-4px',
      }}
      className="hide-mobile"
    >
      01
    </motion.div>
  );
}

export default function Home() {
  return (
    <PageWrapper>

      {/* ══════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════ */}
      <div style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        position: 'relative',
        paddingRight: '40px',    /* ticker space on right */
        overflow: 'hidden',
      }}>
        <ScanLine />
        <HeroIndex />

        <Section style={{ padding: '140px 60px 100px 40px' }}>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            style={{ maxWidth: '820px' }}
          >
            {/* Eyebrow with live dot */}
            <motion.div variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '28px' }}>
              <motion.span
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', display: 'block', boxShadow: '0 0 12px var(--accent)' }}
              />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '4px', color: 'var(--muted)', textTransform: 'uppercase' }}>
                PORTFOLIO · 2026
              </span>
              <span style={{ flex: 1, height: '1px', background: 'var(--border)', maxWidth: '80px' }} />
            </motion.div>

            {/* Main heading — split into 3 lines */}
            <motion.div variants={fadeUp} style={{ overflow: 'hidden' }}>
              {/* Line 1: small label */}
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 'clamp(12px, 1.2vw, 15px)',
                letterSpacing: '6px', color: 'var(--muted)',
                marginBottom: '8px', textTransform: 'uppercase',
              }}>
                MANJEET DHIMAN —
              </div>
              {/* Line 2: massive display */}
              <DisplayHeading size="clamp(56px, 10vw, 130px)" style={{ lineHeight: 0.9, letterSpacing: '6px' }}>
                CRAFTING
              </DisplayHeading>
              {/* Line 3: display + accent cycling */}
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(56px, 10vw, 130px)',
                lineHeight: 0.9, letterSpacing: '6px',
                color: 'var(--white)',
                display: 'flex', alignItems: 'center', gap: '16px',
                flexWrap: 'nowrap', overflow: 'hidden',
                marginBottom: '4px',
              }}>
                WORLDS
              </div>
              {/* Line 4: role cycler, smaller */}
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(32px, 5.5vw, 72px)',
                lineHeight: 1.05, letterSpacing: '4px',
                marginTop: '6px',
                minHeight: 'clamp(40px, 6vw, 80px)',
              }}>
                <RoleCycler />
              </div>
            </motion.div>

            {/* Body text with left accent bar */}
            <motion.div variants={fadeUp} style={{ marginTop: '36px', maxWidth: '480px', paddingLeft: '20px', borderLeft: '2px solid rgba(0,212,255,0.3)' }}>
              <BodyText muted>
                Game developer specializing in Unreal Engine 5, gameplay systems engineering,
                and immersive player experiences. Building interactive worlds, one system at a time.
              </BodyText>
            </motion.div>

            {/* CTA row */}
            <motion.div
              variants={fadeUp}
              style={{ display: 'flex', gap: '12px', marginTop: '44px', flexWrap: 'wrap', alignItems: 'center' }}
            >
              <BtnPrimary href="https://github.com/ManjeetJr">
                VIEW GITHUB ↗
              </BtnPrimary>
              <Link to="/projects">
                <BtnOutline>EXPLORE PROJECTS</BtnOutline>
              </Link>
              <a href="/Manjeet_Dhiman.pdf" download>
                <BtnOutline>RESUME ↓</BtnOutline>
              </a>
            </motion.div>
          </motion.div>
        </Section>

        {/* Vertical ticker on right edge */}
        <VerticalTicker />
      </div>

      {/* ══════════════════════════════════════════════════
          STATS
      ══════════════════════════════════════════════════ */}
      <Section style={{ padding: '0 40px 100px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            borderTop: '1px solid var(--border)',
            borderLeft: '1px solid var(--border)',
          }}
        >
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ background: 'rgba(0,212,255,0.03)' }}
              style={{
                padding: '32px 24px',
                borderRight: '1px solid var(--border)',
                borderBottom: '1px solid var(--border)',
                transition: 'background 0.3s ease',
                position: 'relative', overflow: 'hidden',
              }}
            >
              {/* top accent on hover via framer */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'var(--accent)', transformOrigin: 'left' }}
              />
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(28px, 3vw, 44px)',
                letterSpacing: '2px', color: 'var(--white)', lineHeight: 1,
              }}>
                {typeof s.value === 'number'
                  ? <Counter to={s.value} suffix={s.suffix} />
                  : s.value}
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: '10px',
                letterSpacing: '2px', color: 'var(--muted)', marginTop: '10px',
              }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* ══════════════════════════════════════════════════
          FEATURED PROJECTS
      ══════════════════════════════════════════════════ */}
      <Section style={{ padding: '0 40px 120px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-end', marginBottom: '40px',
            flexWrap: 'wrap', gap: '20px',
          }}
        >
          <div>
            <EyebrowLabel>SELECTED WORK</EyebrowLabel>
            <DisplayHeading size="clamp(32px, 5vw, 56px)">
              FEATURED<br />PROJECTS
            </DisplayHeading>
          </div>
          <Link to="/projects">
            <BtnOutline>VIEW ALL →</BtnOutline>
          </Link>
        </motion.div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px' }}>
          {PROJECTS.slice(0, 2).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              style={{
                position: 'relative', overflow: 'hidden',
                background: p.gradient,
                border: '1px solid var(--border)',
                padding: '40px',
                minHeight: '300px',
                display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                cursor: 'pointer',
              }}
              whileHover="hover"
            >
              {/* Variables for hover state using variants */}
              <motion.div
                variants={{ hover: { scaleX: 1 }, initial: { scaleX: 0.25 } }}
                initial="initial"
                style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                  background: p.accentColor,
                  transformOrigin: 'left',
                  boxShadow: `0 0 20px ${p.accentColor}`,
                  transition: 'transform 0.4s ease',
                }}
              />

              {/* Large bg number */}
              <div style={{
                position: 'absolute', top: '16px', right: '24px',
                fontFamily: 'var(--font-display)', fontSize: '88px',
                color: 'rgba(255,255,255,0.04)', lineHeight: 1,
                userSelect: 'none', pointerEvents: 'none',
              }}>
                0{i + 1}
              </div>

              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: '10px',
                letterSpacing: '2px', color: p.accentColor, marginBottom: '12px',
              }}>
                {p.subtitle}
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(24px, 3vw, 38px)',
                letterSpacing: '3px', color: 'var(--white)', lineHeight: 1,
              }}>
                {p.title}
              </h3>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '14px',
                color: 'var(--muted)', marginTop: '12px',
                lineHeight: 1.65, maxWidth: '400px',
              }}>
                {p.desc}
              </p>
              <div style={{ display: 'flex', gap: '8px', marginTop: '22px', flexWrap: 'wrap' }}>
                {p.tech.slice(0, 3).map(t => (
                  <span key={t} style={{
                    fontFamily: 'var(--font-mono)', fontSize: '10px',
                    padding: '4px 10px',
                    border: `1px solid ${p.accentColor}44`,
                    color: p.accentColor, letterSpacing: '1px',
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ══════════════════════════════════════════════════
          SKILLS CLOUD
      ══════════════════════════════════════════════════ */}
      <Section style={{ padding: '0 40px 140px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ borderTop: '1px solid var(--border)', paddingTop: '60px' }}
        >
          {/* Header row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
            <EyebrowLabel>TECHNICAL ARSENAL</EyebrowLabel>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: 'var(--muted)' }}>
              {SKILLS.flatMap(s => s.items).length} SKILLS
            </span>
          </div>

          {/* Skill pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {SKILLS.flatMap(s => s.items).map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.025, duration: 0.35 }}
                whileHover={{
                  borderColor: 'var(--accent)',
                  color: 'var(--accent)',
                  boxShadow: '0 0 16px rgba(0,212,255,0.15)',
                  scale: 1.04,
                }}
                style={{
                  fontFamily: 'var(--font-mono)', fontSize: '11px',
                  letterSpacing: '1.5px', padding: '8px 16px',
                  border: '1px solid var(--border)',
                  color: 'var(--muted)', cursor: 'default',
                  transition: 'all 0.2s ease',
                  display: 'inline-block',
                }}
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </Section>

      <style>{`
        .hide-mobile { display: block; }
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          div[style*="repeat(4, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; }
          div[style*="repeat(2, 1fr)"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <GameplayShowcase/>
    </PageWrapper>
  );
}