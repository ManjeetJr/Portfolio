import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PageWrapper, EyebrowLabel, DisplayHeading, BodyText, BtnPrimary, BtnOutline, Section, staggerContainer, fadeUp } from '../components/UI';
import { META, PROJECTS, SKILLS } from '../data';

/* ── Typewriter for role cycling ──────────────────────────── */
function RoleCycler() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % META.roles.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <motion.span
      key={idx}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4 }}
      style={{ color: 'var(--accent)', display: 'inline-block' }}
    >
      {META.roles[idx]}
    </motion.span>
  );
}

/* ── Stats row ────────────────────────────────────────────── */
const STATS = [
  { value: '4+',     label: 'PROJECTS SHIPPED' },
  { value: 'UE5',    label: 'PRIMARY ENGINE'   },
  { value: 'C++',    label: 'CORE LANGUAGE'    },
  { value: 'FRONTEND', label: 'DEVLOPER'       },
];

export default function Home() {
  return (
    <PageWrapper>
      {/* ── HERO ──────────────────────────────────────────── */}
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', padding: '120px 40px 80px' }}>
        <Section>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            style={{ maxWidth: '900px' }}
          >
            <motion.div variants={fadeUp}>
              <EyebrowLabel>PORTFOLIO · 2026</EyebrowLabel>
            </motion.div>

            <motion.div variants={fadeUp}>
              <DisplayHeading>
                CRAFTING<br />
                WORLDS<br />
                <RoleCycler />
              </DisplayHeading>
            </motion.div>

            <motion.div variants={fadeUp} style={{ marginTop: '28px', maxWidth: '520px' }}>
              <BodyText muted>
                Game developer specializing in Unreal Engine 5, gameplay systems engineering,
                and immersive player experiences. building the interactive worlds.
              </BodyText>
            </motion.div>

            <motion.div variants={fadeUp} style={{ display: 'flex', gap: '16px', marginTop: '40px', flexWrap: 'wrap' }}>
              <BtnPrimary href="https://github.com/ManjeetJr">
                VIEW GITHUB ↗
              </BtnPrimary>
              <Link to="/projects">
                <BtnOutline>EXPLORE PROJECTS</BtnOutline>
              </Link>
              <a href="/Manjeet_Dhiman.pdf" download>
                <BtnOutline>DOWNLOAD RESUME ↓</BtnOutline>
              </a>
            </motion.div>
          </motion.div>
        </Section>

        {/* Vertical text */}
        <div style={{
          position: 'absolute', right: '40px', top: '50%',
          transform: 'translateY(-50%) rotate(90deg)',
          fontFamily: 'var(--font-mono)', fontSize: '10px',
          letterSpacing: '4px', color: 'var(--muted)',
        }} className="hide-mobile">
          SCROLL TO EXPLORE ——
        </div>

        {/* Corner accent */}
        <div style={{
          position: 'absolute', bottom: '40px', left: '40px',
          fontFamily: 'var(--font-mono)', fontSize: '10px',
          letterSpacing: '2px', color: 'var(--muted)',
        }}>
          {META.college}
        </div>
      </div>

      {/* ── STATS ─────────────────────────────────────────── */}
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
            <div key={i} style={{
              padding: '32px 24px',
              borderRight: '1px solid var(--border)',
              borderBottom: '1px solid var(--border)',
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3vw,42px)', letterSpacing: '2px', color: 'var(--white)', lineHeight: 1 }}>
                {s.value}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: 'var(--muted)', marginTop: '8px' }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </Section>

      {/* ── FEATURED PROJECTS (preview) ───────────────────── */}
      <Section style={{ padding: '0 40px 120px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}
        >
          <div>
            <EyebrowLabel>SELECTED WORK</EyebrowLabel>
            <DisplayHeading size="clamp(32px,5vw,56px)">FEATURED<br />PROJECTS</DisplayHeading>
          </div>
          <Link to="/projects">
            <BtnOutline>VIEW ALL →</BtnOutline>
          </Link>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px' }}>
          {PROJECTS.slice(0, 2).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.01 }}
              style={{
                position: 'relative', overflow: 'hidden',
                background: p.gradient,
                border: '1px solid var(--border)',
                padding: '40px',
                minHeight: '280px',
                display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                cursor: 'pointer',
                transition: 'border-color 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = p.accentColor}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              {/* Accent glow */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: p.accentColor, opacity: 0.8 }} />

              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: p.accentColor, marginBottom: '12px' }}>
                {p.subtitle}
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px,3vw,38px)', letterSpacing: '3px', color: 'var(--white)', lineHeight: 1 }}>
                {p.title}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--muted)', marginTop: '12px', lineHeight: 1.6, maxWidth: '400px' }}>
                {p.desc}
              </p>
              <div style={{ display: 'flex', gap: '8px', marginTop: '20px', flexWrap: 'wrap' }}>
                {p.tech.slice(0, 3).map(t => (
                  <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', padding: '4px 10px', border: `1px solid ${p.accentColor}44`, color: p.accentColor, letterSpacing: '1px' }}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ── SKILLS PREVIEW ────────────────────────────────── */}
      <Section style={{ padding: '0 40px 120px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ borderTop: '1px solid var(--border)', paddingTop: '60px' }}
        >
          <EyebrowLabel>TECHNICAL</EyebrowLabel>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '24px' }}>
            {SKILLS.flatMap(s => s.items).map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                style={{
                  fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '1.5px',
                  padding: '8px 16px', border: '1px solid var(--border)',
                  color: 'var(--muted)', cursor: 'default',
                  transition: 'all 0.2s ease',
                }}
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </Section>

      <style>{`.hide-mobile { display: block; } @media(max-width:768px){.hide-mobile{display:none!important;} section { grid-template-columns: 1fr !important; }}`}</style>
    </PageWrapper>
  );
}