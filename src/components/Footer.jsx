import { Link } from 'react-router-dom';
import { META } from '../data';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '20px',
      position: 'relative',
      zIndex: 1,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '24px', height: '24px', border: '1px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--accent)' }}>MD</span>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', letterSpacing: '1px' }}>
          © {new Date().getFullYear()} {META.name} · All rights reserved
        </span>
      </div>

      <nav style={{ display: 'flex', gap: '24px' }}>
        {['/', '/about', '/projects', '/contact'].map((path, i) => (
          <Link key={path} to={path} style={{
            fontFamily: 'var(--font-mono)', fontSize: '10px',
            letterSpacing: '2px', color: 'var(--muted)',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.target.style.color = 'var(--accent)'}
            onMouseLeave={e => e.target.style.color = 'var(--muted)'}
          >
            {['HOME','ABOUT','PROJECTS','CONTACT'][i]}
          </Link>
        ))}
      </nav>

      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1px' }}>
        BUILT WITH REACT + FRAMER MOTION
      </span>
    </footer>
  );
}