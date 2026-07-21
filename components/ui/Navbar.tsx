'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { COM_URL, AI_URL, IO_URL } from '@/lib/constants';
import { AnimatePresence, motion } from 'framer-motion';

interface NavLink {
  label: string;
  href: string;
}

const ECOSYSTEM: { label: string; key: '.com' | '.ai' | '.io'; url: string }[] = [
  { label: '.com', key: '.com', url: COM_URL },
  { label: '.ai', key: '.ai', url: AI_URL },
  { label: '.io', key: '.io', url: IO_URL },
];

const NAV_LINKS: NavLink[] = [
  { label: 'Smart Farm', href: '#farm' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Field Reports', href: '#field-reports' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const links = NAV_LINKS;
  const active = '.io';
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <nav className="navbar-container" style={navStyle}>
        {/* LEFT — AXOTRIX Wordmark */}
        <a href={COM_URL} style={logoStyle}>
          AXOTRIX
        </a>

        {/* CENTER — Nav links (hidden below 768px via className) */}
        <div className="navbar-center-links" style={centerLinksStyle}>
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href.startsWith('#') && pathname === '/');
            return (
              <a
                key={link.label}
                href={link.href}
                style={{
                  ...linkStyle,
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) (e.target as HTMLElement).style.color = 'var(--text-primary)';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) (e.target as HTMLElement).style.color = 'var(--text-secondary)';
                }}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* RIGHT section: Ecosystem pills + Mobile hamburger */}
        <div style={rightSectionStyle}>
          {/* Ecosystem pills (always visible) */}
          <div className="navbar-pills" style={pillsContainerStyle}>
            {ECOSYSTEM.map((eco) => {
              const isActive = eco.key === active;
              return (
                <a
                  className="navbar-pill"
                  key={eco.key}
                  href={eco.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={isActive ? activePillStyle : inactivePillStyle}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      const el = e.currentTarget;
                      el.style.color = 'var(--text-primary)';
                      el.style.borderColor = 'rgba(255,255,255,0.25)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      const el = e.currentTarget;
                      el.style.color = 'var(--text-muted)';
                      el.style.borderColor = 'var(--border)';
                    }
                  }}
                >
                  {eco.label}
                </a>
              );
            })}
          </div>

          {/* Hamburger button (visible below 768px) */}
          <button
            className="navbar-hamburger"
            onClick={() => setMobileOpen(true)}
            style={hamburgerBtnStyle}
            aria-label="Open navigation menu"
          >
            <span style={hamburgerLineStyle} />
            <span style={{ ...hamburgerLineStyle, width: '16px' }} />
            <span style={hamburgerLineStyle} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={overlayStyle}
          >
            {/* Close button */}
            <button
              onClick={() => setMobileOpen(false)}
              style={closeBtnStyle}
              aria-label="Close navigation menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Mobile nav links */}
            <div style={mobileLinksContainerStyle}>
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.3 }}
                  style={mobileLinkStyle}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = 'var(--text-secondary)';
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Style Objects ─── */

const navStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 100,
  height: '60px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 32px',
  background: 'var(--bg-surface)',
  backdropFilter: 'blur(24px)',
  WebkitBackdropFilter: 'blur(24px)',
  borderBottom: '1px solid var(--border)',
};

const logoStyle: React.CSSProperties = {
  fontWeight: 800,
  fontSize: '13px',
  letterSpacing: '0.28em',
  color: 'var(--text-primary)',
  textDecoration: 'none',
  cursor: 'pointer',
  flexShrink: 0,
};

const centerLinksStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '32px',
};

const linkStyle: React.CSSProperties = {
  fontSize: '13px',
  fontWeight: 500,
  textDecoration: 'none',
  transition: 'color 0.2s',
  cursor: 'pointer',
  position: 'relative',
  paddingBottom: '2px',
};

const rightSectionStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  flexShrink: 0,
};

const pillsContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
};

const pillBaseStyle: React.CSSProperties = {
  padding: '4px 14px',
  borderRadius: '20px',
  fontWeight: 700,
  fontSize: '10px',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  cursor: 'pointer',
  transition: 'all 0.2s',
  textDecoration: 'none',
};

const activePillStyle: React.CSSProperties = {
  ...pillBaseStyle,
  color: 'var(--text-primary)',
  border: '1px solid var(--border-strong)',
  background: 'var(--bg-elevated)',
};

const inactivePillStyle: React.CSSProperties = {
  ...pillBaseStyle,
  color: 'var(--text-muted)',
  border: '1px solid var(--border)',
  background: 'transparent',
};

const hamburgerBtnStyle: React.CSSProperties = {
  display: 'none',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '4px',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: '8px',
};

const hamburgerLineStyle: React.CSSProperties = {
  display: 'block',
  width: '20px',
  height: '1.5px',
  background: 'var(--text-primary)',
  borderRadius: '1px',
};

const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  inset: 0,
  zIndex: 200,
  background: 'rgba(4,6,14,0.97)',
  backdropFilter: 'blur(24px)',
  WebkitBackdropFilter: 'blur(24px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const closeBtnStyle: React.CSSProperties = {
  position: 'absolute',
  top: '18px',
  right: '24px',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: '8px',
};

const mobileLinksContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '28px',
};

const mobileLinkStyle: React.CSSProperties = {
  fontWeight: 700,
  fontSize: '20px',
  color: 'var(--text-secondary)',
  textDecoration: 'none',
  transition: 'color 0.2s',
  cursor: 'pointer',
};
