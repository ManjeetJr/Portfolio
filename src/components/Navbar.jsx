import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const LINKS = [
  { to: '/',        label: 'HOME' },
  { to: '/about',   label: 'ABOUT' },
  { to: '/projects',label: 'PROJECTS' },
  { to: '/contact', label: 'CONTACT' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: scrolled ? '14px 40px' : '22px 40px',
          background: scrolled
            ? 'rgba(5,5,8,0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
          transition: 'padding 0.4s ease, background 0.4s ease',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px',
            border: '1.5px solid var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 14px var(--glow-blue)',
          }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--accent)', lineHeight: 1 }}>MD</span>
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '20px', letterSpacing: '3px', color: 'var(--white)' }}>
            MANJEET
          </span>
        </NavLink>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }} className="nav-desktop">
          {LINKS.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}>
              {({ isActive }) => (
                <motion.span
                  whileHover={{ color: 'var(--accent)' }}
                  style={{
                    display: 'block',
                    padding: '7px 16px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    letterSpacing: '2px',
                    color: isActive ? 'var(--accent)' : 'var(--muted)',
                    position: 'relative',
                    transition: 'color 0.2s',
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      style={{
                        position: 'absolute', bottom: '2px', left: '16px', right: '16px',
                        height: '1px', background: 'var(--accent)',
                        boxShadow: '0 0 8px var(--accent)',
                      }}
                    />
                  )}
                  {l.label}
                </motion.span>
              )}
            </NavLink>
          ))}
        </div>

        {/* CTA */}
        <a
          href="mailto:manjeet@example.com"
          className="nav-desktop"
          style={{
            padding: '9px 20px',
            border: '1px solid var(--accent)',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            letterSpacing: '2px',
            color: 'var(--accent)',
            boxShadow: '0 0 14px var(--glow-blue)',
            transition: 'all 0.2s ease',
          }}
        >
          HIRE ME
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(o => !o)}
          className="nav-mobile"
          aria-label="Menu"
          style={{ display: 'none', flexDirection: 'column', gap: '5px', padding: '4px', background: 'none', border: 'none' }}
        >
          {[0,1,2].map(i => (
            <motion.div key={i}
              animate={open
                ? { rotate: i===0?45:i===2?-45:0, y: i===0?7:i===2?-7:0, opacity: i===1?0:1 }
                : { rotate: 0, y: 0, opacity: 1 }}
              style={{ width: '22px', height: '1.5px', background: 'var(--white)', originX: 0.5 }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16,1,0.3,1] }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, width: '280px',
              zIndex: 999, background: 'var(--bg2)',
              borderLeft: '1px solid var(--border)',
              display: 'flex', flexDirection: 'column', justifyContent: 'center',
              padding: '40px 32px', gap: '8px',
            }}
          >
            {LINKS.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <NavLink to={l.to} end={l.to === '/'}>
                  {({ isActive }) => (
                    <span style={{
                      display: 'block', padding: '14px 0',
                      fontFamily: 'var(--font-display)',
                      fontSize: '32px', letterSpacing: '4px',
                      color: isActive ? 'var(--accent)' : 'var(--off-white)',
                      borderBottom: '1px solid var(--border)',
                    }}>
                      {l.label}
                    </span>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile  { display: flex !important; }
        }
        @media (min-width: 769px) {
          .nav-mobile { display: none !important; }
          .nav-desktop { display: flex !important; }
        }
      `}</style>
    </>
  );
}