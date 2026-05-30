import { motion } from 'framer-motion';
import { PageWrapper, EyebrowLabel, DisplayHeading, BodyText, BtnOutline, Section, staggerContainer, fadeUp } from '../components/UI';
import { SKILLS, META } from '../data';
import manjeetPhoto from '../assets/images/manjeet.png';

const STORY = [
  { label: 'ORIGIN', text: `Every great journey starts with a single question. Mine was — "How do games actually work?" That question pulled me into the mechanics of virtual worlds, and I never looked back. What started as curiosity became craft, and craft became a career path.` },
  { label: 'THE BUILD', text: `Unreal Engine 5 is my primary forge. I work across C++, Blueprint, and engine tooling to build high-performance gameplay systems — movement, physics, AI, and everything in between. If it ships and feels good, that's the mission accomplished.` },
  { label: 'BEYOND', text: `Alongside my crew Innocent — Mayur and Shildeep — I’ve worked on OPERA, a DevOps-based project focused on automating deployment workflows, server management, monitoring, and collaboration using modern development practices. Along with building full-stack applications in React and Spring Boot, working on OPERA helped us strengthen our understanding of scalable systems, teamwork, and real-world software development.
` },
];

export default function About() {
  return (
    <PageWrapper>
      <div style={{ paddingTop: '120px' }}>

        {/* ── HERO SECTION ─────────────────────────────────── */}
        <Section style={{ padding: '0 40px 100px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>

            {/* Left: Text */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={fadeUp}>
                <EyebrowLabel>THE DEVELOPER</EyebrowLabel>
                <DisplayHeading>
                  MANJEET<br />
                  <span style={{ color: 'var(--accent)' }}>DHIMAN</span>
                </DisplayHeading>
              </motion.div>

              <motion.div variants={fadeUp} style={{ marginTop: '24px' }}>
                <BodyText muted>
                  Gameplay Programmer · UE5 Developer<br />
                  Computer Engineering Graduate<br />
                  Nagpur, India
                </BodyText>
              </motion.div>

              <motion.div variants={fadeUp}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0', marginTop: '40px', borderTop: '1px solid var(--border)' }}>
                  {[
                    { k: 'ENGINE',   v: 'Unreal Engine 5'   },
                    { k: 'LANGUAGE', v: 'C++ & Blueprint'   },
                    // { k: 'CTF TEAM', v: 'hackHive'          },
                    { k: 'STATUS',   v: META.status         },
                  ].map(row => (
                    <div key={row.k} style={{
                      display: 'flex', justifyContent: 'space-between',
                      padding: '16px 0', borderBottom: '1px solid var(--border)',
                    }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '2px', color: 'var(--muted)' }}>{row.k}</span>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 600, color: 'var(--white)' }}>{row.v}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} style={{ marginTop: '32px', display: 'flex', gap: '12px' }}>
                <a href="/Manjeet_Dhiman.pdf" download>
                  <BtnOutline>DOWNLOAD RESUME ↓</BtnOutline>
                </a>
                <BtnOutline href="https://github.com/ManjeetJr">
                  GITHUB ↗
                </BtnOutline>
              </motion.div>
            </motion.div>

            {/* Right: Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16,1,0.3,1], delay: 0.2 }}
              style={{ position: 'relative' }}
            >
              <div style={{
                position: 'relative',
                border: '1px solid var(--border)',
                overflow: 'hidden',
              }}>
                {/* Accent top line */}
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'var(--accent)', zIndex: 2 }} />

                <img
                  src={manjeetPhoto}
                  alt="Manjeet Dhiman"
                  style={{
                    width: '100%',
                    aspectRatio: '3/4',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    display: 'block',
                    filter: 'contrast(1.05) brightness(0.9)',
                  }}
                />

                {/* Overlay scanline effect */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.03) 0px, rgba(0,0,0,0.03) 1px, transparent 1px, transparent 3px)',
                  pointerEvents: 'none',
                }} />

                {/* Name overlay */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  padding: '20px 24px',
                  background: 'linear-gradient(transparent, rgba(5,5,8,0.95))',
                }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', letterSpacing: '3px', color: 'var(--white)' }}>MANJEET DHIMAN</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: 'var(--accent)', marginTop: '4px' }}>GAME DEVELOPER · UE5</div>
                </div>
              </div>

              {/* Corner brackets decoration */}
              {[['0px','0px'], ['0px','auto'], ['auto','0px'], ['auto','auto']].map(([t, b], i) => (
                <div key={i} style={{
                  position: 'absolute',
                  top: t === '0px' ? '-8px' : 'auto',
                  bottom: b === 'auto' ? 'auto' : '-8px',
                  left: i % 2 === 0 ? '-8px' : 'auto',
                  right: i % 2 === 1 ? '-8px' : 'auto',
                  width: '16px', height: '16px',
                  borderTop: (i < 2) ? '1.5px solid var(--accent)' : 'none',
                  borderBottom: (i >= 2) ? '1.5px solid var(--accent)' : 'none',
                  borderLeft: (i % 2 === 0) ? '1.5px solid var(--accent)' : 'none',
                  borderRight: (i % 2 === 1) ? '1.5px solid var(--accent)' : 'none',
                }} />
              ))}
            </motion.div>
          </div>
        </Section>

        {/* ── STORY SECTIONS ───────────────────────────────── */}
        <Section style={{ padding: '0 40px 100px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ borderTop: '1px solid var(--border)', paddingTop: '60px' }}
          >
            <EyebrowLabel>THE CHRONICLE</EyebrowLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {STORY.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  style={{
                    display: 'grid', gridTemplateColumns: '180px 1fr',
                    gap: '40px', padding: '40px 0',
                    borderBottom: '1px solid var(--border)',
                    alignItems: 'start',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--accent)', paddingTop: '4px' }}>
                    {s.label}
                  </span>
                  <BodyText muted>{s.text}</BodyText>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Section>

        {/* ── SKILLS GRID ──────────────────────────────────── */}
        <Section style={{ padding: '0 40px 120px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <EyebrowLabel>TECHNICAL ARSENAL</EyebrowLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1px', border: '1px solid var(--border)', marginTop: '32px' }}>
              {SKILLS.map((cat, ci) => (
                <div key={cat.cat} style={{ padding: '28px', borderRight: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '3px', color: 'var(--accent)', marginBottom: '16px' }}>
                    {cat.cat}
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {cat.items.map(item => (
                      <li key={item} style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 500, color: 'var(--off-white)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ width: '4px', height: '4px', background: 'var(--accent)', display: 'block', flexShrink: 0 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </Section>

      </div>
      <style>{`@media(max-width:768px){section > div { grid-template-columns: 1fr !important; gap: 40px !important; } div[style*="grid-template-columns: 180px"] { grid-template-columns: 1fr !important; gap: 12px !important; }}`}</style>
    </PageWrapper>
  );
}