import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import MusicToggle from './MusicToggle';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'background-color 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',
        backgroundColor: scrolled ? 'rgba(255, 248, 237, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(197, 164, 109, 0.32)' : '1px solid transparent',
        boxShadow: scrolled ? '0 8px 28px -12px rgba(118, 43, 61, 0.12)' : 'none',
      }}
    >
      <nav
        aria-label={t.navAriaLabel}
        className="container-wide"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '4.25rem',
          gap: '0.65rem',
        }}
      >
        {/* Couple Monogram / Brand */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="nav-brand-link"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.48rem',
            fontFamily: 'var(--font-serif-bn)',
            fontWeight: 700,
            fontSize: 'clamp(0.92rem, 3.3vw, 1.12rem)',
            color: '#762B3D',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '1.85rem',
              height: '1.85rem',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #762B3D, #963B51)',
              color: '#FFF8ED',
              border: '1.5px solid #C5A46D',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.78rem',
              fontWeight: 600,
              boxShadow: '0 4px 12px rgba(118, 43, 61, 0.2)',
            }}
          >
            {t.brandMonogram}
          </span>
          <span className="nav-brand-title">{t.brandTitle}</span>
        </a>

        {/* Desktop Links */}
        <ul
          className="nav-desktop-list"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.55rem',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          {t.navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="nav-link-item"
                style={{
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  color: '#4A252E',
                  position: 'relative',
                  paddingBlock: '0.25rem',
                  transition: 'color 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls: Translate Dropdown + Music Toggle + Mobile Drawer Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
          {/* Language Dropdown (Bengali / English) */}
          <div
            className="lang-select-wrap"
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              borderRadius: '999px',
              border: `1px solid ${scrolled ? 'rgba(118, 43, 61, 0.25)' : 'rgba(197, 164, 109, 0.6)'}`,
              background: scrolled ? 'rgba(255, 248, 237, 0.92)' : 'rgba(255, 248, 237, 0.8)',
              color: '#762B3D',
              backdropFilter: 'blur(8px)',
              paddingInline: '0.58rem 0.45rem',
              height: '2.05rem',
              gap: '0.28rem',
            }}
          >
            <Globe size={14} color="#762B3D" style={{ flexShrink: 0, pointerEvents: 'none' }} />
            <select
              aria-label={t.languageLabel}
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="lang-select"
              style={{
                appearance: 'none',
                WebkitAppearance: 'none',
                background: 'transparent',
                border: 'none',
                color: '#762B3D',
                fontSize: '0.8rem',
                fontWeight: 600,
                paddingRight: '1.05rem',
                cursor: 'pointer',
                outline: 'none',
                fontFamily: 'inherit',
              }}
            >
              <option value="bn">বাংলা</option>
              <option value="en">English</option>
            </select>
            <ChevronDown
              size={13}
              color="#762B3D"
              style={{
                position: 'absolute',
                right: '0.48rem',
                pointerEvents: 'none',
              }}
            />
          </div>

          <MusicToggle scrolled={scrolled} />

          <button
            type="button"
            className="nav-mobile-btn"
            aria-label={menuOpen ? t.menuCloseAria : t.menuOpenAria}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              width: '2.15rem',
              height: '2.15rem',
              borderRadius: '999px',
              border: '1px solid rgba(118, 43, 61, 0.25)',
              background: 'rgba(255, 248, 237, 0.9)',
              color: '#762B3D',
            }}
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            style={{
              backgroundColor: 'rgba(255, 248, 237, 0.98)',
              borderBottom: '1px solid rgba(197, 164, 109, 0.45)',
              boxShadow: '0 18px 36px -14px rgba(118, 43, 61, 0.18)',
              padding: '0.75rem 1.25rem 1.25rem',
            }}
          >
            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
              }}
            >
              {t.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    style={{
                      display: 'block',
                      padding: '0.7rem 0.9rem',
                      borderRadius: '12px',
                      fontSize: '1.02rem',
                      fontWeight: 500,
                      color: '#762B3D',
                      backgroundColor: 'rgba(243, 216, 199, 0.28)',
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-link-item:hover {
          color: #762B3D !important;
        }
        .nav-link-item::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 1.5px;
          background: linear-gradient(90deg, #C5A46D, #762B3D);
          transition: width 0.26s ease;
        }
        .nav-link-item:hover::after {
          width: 100%;
        }
        .lang-select option {
          background: #FFF8ED;
          color: #762B3D;
        }
        @media (max-width: 900px) {
          .nav-desktop-list {
            display: none !important;
          }
          .nav-mobile-btn {
            display: inline-flex !important;
          }
        }
        @media (max-width: 480px) {
          .music-label-text {
            display: none;
          }
          .music-toggle-btn {
            padding: 0 !important;
            width: 2.05rem;
            height: 2.05rem;
          }
        }
        @media (max-width: 350px) {
          .nav-brand-title {
            font-size: 0.85rem;
          }
        }
      `}</style>
    </header>
  );
}
