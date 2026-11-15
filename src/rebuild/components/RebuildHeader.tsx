/**
 * RebuildHeader — fluid, scroll-reactive header with mega panels.
 *
 * Transparent over the hero; condenses into a centred capsule once you scroll
 * (the zoox.com expand/collapse), lifts away while you keep scrolling down,
 * drops back the moment you scroll up. Hovering or tabbing into it re-expands.
 *
 * The first four items open panels (MegaMenu) instead of a list. Pointer
 * behaviour uses intent delays — 90ms to open, 220ms to close — so a cursor
 * crossing the bar on its way somewhere else does not flash a panel, and a
 * cursor moving diagonally from the trigger into the panel does not lose it.
 * Keyboard: Enter/Space/ArrowDown open a panel and move focus into it, Escape
 * closes it and returns focus to its trigger.
 *
 * State lives in data attributes read by nav-fluid.css and mega-menu.css.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Linkedin, Menu, X, Youtube } from 'lucide-react';
import WordMark from '../../components/WordMark';
import MegaMenu from './MegaMenu';
import { megaOrder, type MegaKey } from './megaKeys';
import { practices, practiceOrder } from '../../data/capabilities';
import { problems } from '../../data/solutions';
import '../../styles/nav-fluid.css';
import '../../styles/mega-menu.css';

type NavItem = { label: string; href: string; mega?: MegaKey };

/**
 * Four questions and a door. Solutions leads, because a buyer arrives with a
 * problem, not with our org chart.
 */
const navLinks: NavItem[] = [
  { label: 'Solutions', href: '/solutions', mega: 'solutions' },
  { label: 'Practices', href: '/sap-practice', mega: 'practices' },
  { label: 'Products', href: '/products', mega: 'products' },
  { label: 'Workbench', href: '/our-thinking', mega: 'workbench' },
  { label: 'About', href: '/about' },
];

/** Which nav item a route belongs to. */
const sectionOf = (path: string): string | null => {
  if (path.startsWith('/solutions')) return '/solutions';
  if (
    ['/sap-practice', '/sap-ai', '/agentic-ai', '/practice', '/approach', '/sap-commerce-upgrade'].includes(path)
  )
    return '/sap-practice';
  if (path.startsWith('/products')) return '/products';
  if (path.startsWith('/our-thinking')) return '/our-thinking';
  if (path.startsWith('/about')) return '/about';
  return null;
};

/** The mobile sheet groups the same destinations as the panels. */
const mobileGroups: { label: string; links: { label: string; href: string }[] }[] = [
  {
    label: 'Solutions',
    links: [
      { label: 'All solutions', href: '/solutions' },
      ...problems.map((p) => ({ label: p.short, href: `/solutions#${p.id}` })),
    ],
  },
  {
    label: 'Practices',
    links: [
      ...practiceOrder.map((k) => ({ label: practices[k].label, href: practices[k].path })),
      { label: 'Why we exist', href: '/practice' },
      { label: 'How we deliver', href: '/approach' },
    ],
  },
  {
    label: 'Products',
    links: [
      { label: 'All products', href: '/products' },
      { label: 'Commerce Cloud upgrade', href: '/sap-commerce-upgrade' },
    ],
  },
  { label: 'Workbench', links: [{ label: 'Engagements & arguments', href: '/our-thinking' }] },
];

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/thevarahi-group', icon: Linkedin },
  { label: 'YouTube', href: 'https://www.youtube.com/@architectZero-LMS', icon: Youtube },
];

type NavState = 'top' | 'condensed' | 'hidden';

const TOP_ZONE = 28;
const HIDE_AFTER = 460;
const OPEN_DELAY = 90;
const CLOSE_DELAY = 220;

const RebuildHeader: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState<NavState>('top');
  const [hovering, setHovering] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mega, setMega] = useState<MegaKey | null>(null);
  const [direction, setDirection] = useState(1);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const triggers = useRef<Partial<Record<MegaKey, HTMLButtonElement | null>>>({});
  const location = useLocation();

  const activeHref = sectionOf(location.pathname);
  const litHref = hovered ?? activeHref;

  const show = useCallback((key: MegaKey | null) => {
    setMega((prev) => {
      if (prev && key) {
        setDirection(megaOrder.indexOf(key) >= megaOrder.indexOf(prev) ? 1 : -1);
      }
      return key;
    });
  }, []);

  const schedule = useCallback(
    (key: MegaKey | null, delay: number) => {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => show(key), delay);
    },
    [show]
  );

  const closeNow = useCallback(() => {
    window.clearTimeout(timer.current);
    setMega(null);
  }, []);

  // any navigation closes everything
  useEffect(() => {
    closeNow();
    setIsOpen(false);
  }, [location.pathname, location.hash, closeNow]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Escape closes the panel and returns focus to the trigger that opened it
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const t = triggers.current[mega];
        closeNow();
        t?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mega, closeNow]);

  useEffect(() => {
    let last = window.scrollY;
    let queued = false;

    const settle = () => {
      queued = false;
      const y = window.scrollY;
      const delta = y - last;
      last = y;

      if (y <= TOP_ZONE) setState('top');
      else if (delta > 4 && y > HIDE_AFTER) setState('hidden');
      else if (delta < -4 || y <= HIDE_AFTER) setState('condensed');
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(settle);
    };

    settle();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // scrolling the page away closes an open panel
  useEffect(() => {
    if (state === 'hidden') closeNow();
  }, [state, closeNow]);

  useEffect(() => {
    if ((hovering || isOpen || mega) && state === 'hidden') setState('condensed');
  }, [hovering, isOpen, mega, state]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const focusFirstInPanel = () => {
    window.requestAnimationFrame(() =>
      window.requestAnimationFrame(() => document.querySelector<HTMLElement>('#vn-mega a')?.focus())
    );
  };

  const compact = state !== 'top' && !hovering && !isOpen && !mega;

  return (
    <>
      <header
        className="vn-header vn-header--fluid"
        data-state={state}
        data-compact={compact}
        data-mega={mega ? 'open' : 'closed'}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => {
          setHovering(false);
          setHovered(null);
          schedule(null, CLOSE_DELAY);
        }}
        onFocusCapture={() => setHovering(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setHovering(false);
            closeNow();
          }
        }}
      >
        <div className="vn-container vn-header__inner">
          <Link className="vn-brand" to="/" aria-label="Varahi home">
            <WordMark />
          </Link>

          <nav className="vn-nav" aria-label="Primary navigation" onMouseLeave={() => setHovered(null)}>
            {navLinks.map((link) => {
              const lit = litHref === link.href;
              const pill = lit && (
                <motion.span
                  className="vn-nav__pill"
                  layoutId="vn-nav-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }}
                />
              );

              if (!link.mega) {
                return (
                  <NavLink
                    key={link.href}
                    to={link.href}
                    className={activeHref === link.href ? 'active' : undefined}
                    onMouseEnter={() => {
                      setHovered(link.href);
                      schedule(null, CLOSE_DELAY);
                    }}
                    onFocus={() => {
                      setHovered(link.href);
                      closeNow();
                    }}
                  >
                    {pill}
                    {link.label}
                  </NavLink>
                );
              }

              const key = link.mega;
              const expanded = mega === key;
              return (
                <button
                  key={link.href}
                  ref={(el) => {
                    triggers.current[key] = el;
                  }}
                  type="button"
                  className={`vn-nav__trigger${activeHref === link.href ? ' active' : ''}`}
                  aria-expanded={expanded}
                  aria-controls="vn-mega"
                  onMouseEnter={() => {
                    setHovered(link.href);
                    schedule(key, mega ? 0 : OPEN_DELAY);
                  }}
                  onFocus={() => setHovered(link.href)}
                  onClick={() => (expanded ? closeNow() : show(key))}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      show(key);
                      focusFirstInPanel();
                    }
                  }}
                >
                  {pill}
                  {link.label}
                  <ChevronDown className="vn-nav__chev" size={12} strokeWidth={2} aria-hidden="true" />
                </button>
              );
            })}
          </nav>

          <div className="vn-header__actions">
            <Link className="vn-header__cta" to="/engage">
              Talk to us
            </Link>
            <div className="vn-header__social" aria-label="Social links">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
                    <Icon size={16} strokeWidth={1.9} />
                  </a>
                );
              })}
            </div>
          </div>

          <button
            className="vn-menu-button"
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        <div className="vn-container vn-mega__anchor">
          <MegaMenu
            open={mega}
            direction={direction}
            onNavigate={closeNow}
            onEnter={() => window.clearTimeout(timer.current)}
            onLeave={() => schedule(null, CLOSE_DELAY)}
          />
        </div>

        <div className={`vn-mobile-menu${isOpen ? ' is-open' : ''}`}>
          <nav aria-label="Mobile navigation" className="vn-mobile-groups">
            {mobileGroups.map((g) => {
              const openGroup = mobileGroup === g.label;
              return (
                <div className="vn-mobile-group" key={g.label} data-open={openGroup}>
                  <button
                    type="button"
                    className="vn-mobile-group__head"
                    aria-expanded={openGroup}
                    onClick={() => setMobileGroup(openGroup ? null : g.label)}
                  >
                    {g.label}
                    <ChevronDown size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {openGroup && (
                      <motion.div
                        className="vn-mobile-group__body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {g.links.map((l) => (
                          <Link key={l.href} to={l.href} onClick={() => setIsOpen(false)}>
                            {l.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
            <NavLink to="/about" onClick={() => setIsOpen(false)}>
              About
            </NavLink>
            <NavLink to="/engage" onClick={() => setIsOpen(false)}>
              Talk to us
            </NavLink>
          </nav>
        </div>
      </header>

      {/* the page dims behind an open panel — click it to close */}
      <AnimatePresence>
        {mega && (
          <motion.div
            className="vn-mega-veil"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeNow}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default RebuildHeader;
