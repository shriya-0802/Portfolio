import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { DownloadIcon, MenuIcon } from './Icons';

interface NavbarProps {
  onOpenContactModal: () => void;
}

const NAV_LINKS = [
  { href: '#experience', label: 'Experience', id: 'experience' },
  { href: '#projects', label: 'Projects', id: 'projects' },
  { href: '#skills', label: 'Skills', id: 'skills' },
  { href: '#education', label: 'Education', id: 'education' },
  { href: '#about', label: 'About', id: 'about' },
];

export function Navbar({ onOpenContactModal }: NavbarProps) {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  const [isWide, setIsWide] = useState(true);
  const [activeId, setActiveId] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastWidth = header.clientWidth;

    const measure = () => {
      const wasOpen = menu.matches(':popover-open');
      header.classList.add('is-measuring', 'is-wide');
      menu.removeAttribute('popover');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;
      setIsWide(fits);

      if (fits) {
        header.classList.add('is-wide');
        menu.removeAttribute('popover');
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen) {
          try {
            menu.showPopover();
          } catch {}
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    const observer = new ResizeObserver(() => {
      const currentWidth = header.clientWidth;
      if (header.classList.contains('is-wide') || currentWidth > lastWidth) {
        measure();
      }
      lastWidth = currentWidth;
    });

    observer.observe(header);
    observer.observe(menu);
    measure();

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.id), 'contact'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-36% 0px -54% 0px', threshold: 0 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      sectionObserver.disconnect();
    };
  }, []);

  const closeMenuIfPopover = () => {
    const menu = menuRef.current;
    if (!menu || isWide) return;
    if (menu.matches(':popover-open')) {
      try {
        menu.hidePopover();
      } catch {}
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header ${isWide ? 'is-wide' : ''} ${scrolled ? 'is-scrolled' : ''}`}
    >
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div ref={innerRef} className="header-inner shell">
        <a href="#hero" className="site-brand">
          <span className="brand-monogram-box" aria-hidden="true">SM</span>
          <span className="brand-name">{PROFILE.name}</span>
          <span className="brand-title">Software Engineer</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            {...({
              popovertarget: 'site-menu',
              popovertargetaction: 'toggle',
            } as Record<string, string>)}
            aria-controls="site-menu"
          >
            <MenuIcon />
            <span>Menu</span>
          </button>

          <ul ref={menuRef} id="site-menu" className="site-menu">
            {NAV_LINKS.map((link) => {
              const isCurrent = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`nav-link ${isCurrent ? 'is-active' : ''}`}
                    aria-current={isCurrent ? 'location' : undefined}
                    onClick={closeMenuIfPopover}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-cta-wrap">
          <a
            href={PROFILE.resumeUrl}
            download="Shriya-Mohanty-Resume.pdf"
            className="nav-resume-btn"
          >
            <DownloadIcon />
            <span>Resume</span>
          </a>
          <button type="button" onClick={onOpenContactModal} className="nav-cta">
            Contact
          </button>
        </div>
      </div>
    </header>
  );
}
