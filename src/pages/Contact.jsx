import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageWrapper, EyebrowLabel, DisplayHeading, BodyText, BtnPrimary, BtnOutline, Section, staggerContainer, fadeUp } from '../components/UI';
import { SOCIALS, META } from '../data';

export default function Contact() {
  const [hovered, setHovered] = useState(null);

  return (
    <PageWrapper>
      <div style={{ paddingTop: '120px' }}>

        {/* ── HEADER ─────────────────────────────────────── */}
        <Section style={{ padding: '0 40px 80px' }}>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeUp}>
              <EyebrowLabel>CONTACT PAGE</EyebrowLabel>
              <DisplayHeading>
                LET'S<br />
                <span style={{ color: 'var(--accent)' }}>CONNECT</span>
              </DisplayHeading>
            </motion.div>
            <motion.div variants={fadeUp} style={{ maxWidth: '480px', marginTop: '20px' }}>
              <BodyText muted>
                Open to game dev roles, creative collaborations, and meaningful projects.
                 — ready to ship.
              </BodyText>
            </motion.div>

            {/* Status indicator */}
            <motion.div
              variants={fadeUp}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginTop: '28px', padding: '10px 20px', border: '1px solid rgba(52,211,153,0.3)', background: 'rgba(52,211,153,0.05)' }}
            >
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399', display: 'block', boxShadow: '0 0 10px #34d399' }}
              />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '2px', color: '#34d399' }}>
                CURRENTLY AVAILABLE FOR PROJECT
              </span>
            </motion.div>
          </motion.div>
        </Section>

        {/* ── MAIN GRID ──────────────────────────────────── */}
        <Section style={{ padding: '0 40px 120px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', borderTop: '1px solid var(--border)' }}>

            {/* Left: Direct contact */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
              style={{ padding: '60px 0 60px', borderRight: '1px solid var(--border)', paddingRight: '60px' }}
            >
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--muted)', marginBottom: '32px' }}>
                DIRECT CONTACT
              </p>

              <motion.a
                href="mailto:manjeetdhiman2611@gmail.com"
                whileHover={{ x: 6 }}
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(20px,3vw,36px)',
                  letterSpacing: '2px',
                  color: 'var(--white)',
                  marginBottom: '16px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--white)'}
              >
                manjeetdhiman2611@gmail.com
              </motion.a>

              <BodyText muted style={{ fontSize: '14px', marginBottom: '40px' }}>
                Response time: within 24 hours
              </BodyText>

              <BtnPrimary href="manjeetdhiman2611@gmail.com">
                SEND MESSAGE ↗
              </BtnPrimary>

              {/* Info blocks */}
              <div style={{ marginTop: '60px', display: 'flex', flexDirection: 'column', gap: '0' }}>
                {[
                  { k: 'LOCATION', v: 'Nagpur, Maharashtra, India' },
                  // { k: 'COLLEGE',  v: 'WCEM · MSBTE'              },
                  { k: 'FOCUS',    v: 'Game Development · UE5'    },
                  { k: 'OPEN TO',  v: 'Project · talk about projects · gaming' },
                ].map(r => (
                  <div key={r.k} style={{ padding: '16px 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: 'var(--muted)' }}>{r.k}</span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 500, color: 'var(--off-white)', textAlign: 'right' }}>{r.v}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Socials */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16,1,0.3,1], delay: 0.1 }}
              style={{ padding: '60px 0 60px', paddingLeft: '60px' }}
            >
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--muted)', marginBottom: '32px' }}>
                FIND ME ONLINE
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {SOCIALS.map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    onMouseEnter={() => setHovered(s.label)}
                    onMouseLeave={() => setHovered(null)}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '22px 0', borderBottom: '1px solid var(--border)',
                      textDecoration: 'none', transition: 'all 0.25s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <motion.span
                        animate={{ width: hovered === s.label ? '24px' : '8px' }}
                        style={{ height: '1px', background: hovered === s.label ? 'var(--accent)' : 'var(--muted)', display: 'block', transition: 'all 0.3s ease' }}
                      />
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px,2.5vw,32px)', letterSpacing: '3px', color: hovered === s.label ? 'var(--accent)' : 'var(--white)', transition: 'color 0.25s' }}>
                        {s.label.toUpperCase()}
                      </span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '1px', color: hovered === s.label ? 'var(--accent)' : 'var(--muted)', transition: 'color 0.25s' }}>
                      {s.mono} ↗
                    </span>
                  </motion.a>
                ))}
              </div>

              {/* Decorative box */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                style={{
                  marginTop: '48px', padding: '28px',
                  border: '1px solid var(--border)',
                  background: 'var(--surface)',
                  position: 'relative', overflow: 'hidden',
                }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'var(--accent)', opacity: 0.6 }} />
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: 'var(--muted)', marginBottom: '12px' }}>
                  CURRENT
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 500, color: 'var(--off-white)', lineHeight: 1.6 }}>
                Computer Science & Engineering student focused on building immersive gameplay systems and 
                modern software experiences. Together with my crew 
                Innocent — Mayur and Shildeep — we successfully built OPERA, 
                a DevOps automation platform powered by Spring Boot and GitHub OAuth2, 
                designed to streamline deployment workflows, authentication, and developer collaboration.

                </p>
              </motion.div>
            </motion.div>
          </div>
        </Section>

      </div>
      <style>{`@media(max-width:768px){div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; } div[style*="paddingRight: 60px"] { padding-right: 0 !important; border-right: none !important; } div[style*="paddingLeft: 60px"] { padding-left: 0 !important; }}`}</style>
    </PageWrapper>
  );
}