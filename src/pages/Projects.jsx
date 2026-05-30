import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageWrapper, EyebrowLabel, DisplayHeading, BodyText, BtnPrimary, BtnOutline, Section, staggerContainer, fadeUp } from '../components/UI';
import { PROJECTS } from '../data';

function ProjectCard({ p, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      variants={fadeUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        background: p.gradient,
        border: `1px solid ${hovered ? p.accentColor : 'var(--border)'}`,
        overflow: 'hidden',
        transition: 'border-color 0.35s ease',
      }}
    >
      {/* Top accent line */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0.3, opacity: hovered ? 1 : 0.5 }}
        transition={{ duration: 0.4 }}
        style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
          background: p.accentColor,
          transformOrigin: 'left',
          boxShadow: `0 0 20px ${p.accentColor}`,
        }}
      />

      {/* Index number */}
      <div style={{
        position: 'absolute', top: '28px', right: '28px',
        fontFamily: 'var(--font-display)', fontSize: '80px',
        color: 'rgba(255,255,255,0.04)', lineHeight: 1,
        userSelect: 'none', pointerEvents: 'none',
      }}>
        0{index + 1}
      </div>

      <div style={{ padding: '44px 44px 36px' }}>
        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '10px',
              letterSpacing: '2px', color: p.accentColor, display: 'block', marginBottom: '8px',
            }}>
              {p.subtitle}
            </span>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px,4vw,48px)',
              letterSpacing: '4px', color: 'var(--white)', lineHeight: 0.95,
            }}>
              {p.title}
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px',
              padding: '5px 12px', border: `1px solid ${p.accentColor}55`,
              color: p.accentColor,
            }}>
              {p.status}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1px' }}>
              {p.year}
            </span>
          </div>
        </div>

        {/* Description */}
        <BodyText muted style={{ maxWidth: '620px', marginBottom: '16px' }}>{p.desc}</BodyText>

        {/* Expanded description on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                fontFamily: 'var(--font-body)', fontSize: '14px',
                color: 'rgba(200,204,216,0.6)', lineHeight: 1.7,
                marginBottom: '16px', overflow: 'hidden',
                borderLeft: `2px solid ${p.accentColor}44`,
                paddingLeft: '16px',
              }}
            >
              {p.longDesc}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Role */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
          <span style={{ width: '12px', height: '1px', background: 'var(--muted)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '2px', color: 'var(--muted)' }}>
            ROLE: {p.role.toUpperCase()}
          </span>
        </div>

        {/* Tech stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
          {p.tech.map(t => (
            <motion.span
              key={t}
              whileHover={{ borderColor: p.accentColor, color: p.accentColor }}
              style={{
                fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '1.5px',
                padding: '6px 14px', border: '1px solid var(--border)',
                color: 'var(--muted)', transition: 'all 0.2s ease',
              }}
            >
              {t}
            </motion.span>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <BtnPrimary
            href={p.link}
            style={{ background: p.accentColor, boxShadow: `0 0 24px ${p.accentColor}44` }}
          >
            VIEW PROJECT ↗
          </BtnPrimary>
          {p.status === 'LIVE' && (
            <BtnOutline href={p.link}>
              PLAY DEMO ▶
            </BtnOutline>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <PageWrapper>
      <div style={{ paddingTop: '120px' }}>
        {/* Header */}
        <Section style={{ padding: '0 40px 80px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
          >
            <EyebrowLabel>PROJECTS</EyebrowLabel>
            <DisplayHeading>
              BUILD-TESTED<br />
              <span style={{ color: 'var(--accent)' }}>PROJECTS</span>
            </DisplayHeading>
            <BodyText muted style={{ maxWidth: '480px', marginTop: '20px' }}>
              Every project is a completed mission — engineered with precision, shipped with intent.
            </BodyText>
          </motion.div>
        </Section>

        {/* Project cards */}
        <Section style={{ padding: '0 40px 120px' }}>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
          >
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.id} p={p} index={i} />
            ))}
          </motion.div>
        </Section>

        {/* Bottom CTA */}
        <Section style={{ padding: '0 40px 120px', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ borderTop: '1px solid var(--border)', paddingTop: '60px' }}
          >
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '3px', color: 'var(--muted)', marginBottom: '20px' }}>
              MORE WORK ON GITHUB
            </p>
            <BtnPrimary href="https://github.com/ManjeetJr">
              VIEW ALL REPOSITORIES ↗
            </BtnPrimary>
          </motion.div>
        </Section>
      </div>
    </PageWrapper>
  );
}