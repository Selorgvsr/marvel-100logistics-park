import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { HEADER_NAV, LOGO_ALT, LOGO_SRC, ROUTES } from '@/utils/constants';
import { cn } from '@/utils/helpers';

const MOBILE_NAV_QUERY = '(max-width: 767px)';

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const menuId = useId();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_NAV_QUERY);
    const onChange = () => {
      if (!media.matches) setOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return (
    <header ref={headerRef} className={cn('site-header', open && 'is-menu-open')}>
      <div className="site-header__inner">
        <Link to={ROUTES.home} className="site-header__logo" aria-label="Marvel 100 Logistics Park home">
          <img src={LOGO_SRC} alt={LOGO_ALT} width={120} height={80} />
        </Link>

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="site-header__toggle-bars" aria-hidden="true" />
        </button>

        <nav id={menuId} className={cn('site-header__nav', open && 'is-open')} aria-label="Main">
          {HEADER_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => cn('site-header__link', isActive && 'is-active')}
            >
              {item.label}
            </NavLink>
          ))}
          <Button to={ROUTES.contact} variant="accent">
            Contact
          </Button>
        </nav>
      </div>
    </header>
  );
}
