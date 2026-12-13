import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router';

import { useAuth } from '@/features/auth/hooks/useAuth';
import { getAuthErrorMessage } from '@/features/auth/utils/authError';
import { useToast } from '@/shared/hooks/useToast';

const navigationLinks = [
  { label: 'Latest', to: '/', end: true },
  { label: 'Saved stories', to: '/favourites', end: false },
  { label: 'About', to: '/about', end: false },
];

type Theme = 'light' | 'dark';

const getInitialTheme = (): Theme => {
  const savedTheme = window.localStorage.getItem('pv-news-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
};

const SiteNavigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const closeMenuRef = useRef<HTMLButtonElement>(null);
  const menuSheetRef = useRef<HTMLElement>(null);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const accountToggleRef = useRef<HTMLButtonElement>(null);
  const { user, isReady, signOut } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('pv-news-theme', theme);
  }, [theme]);

  useEffect(() => {
    const desktopViewport = window.matchMedia('(min-width: 721px)');
    const closeOnDesktop = () => {
      if (desktopViewport.matches) {
        setIsMenuOpen(false);
        setIsAccountMenuOpen(false);
      }
    };

    desktopViewport.addEventListener('change', closeOnDesktop);
    return () => {
      desktopViewport.removeEventListener('change', closeOnDesktop);
    };
  }, []);

  useEffect(() => {
    if (!isAccountMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !accountMenuRef.current?.contains(event.target)
      ) {
        setIsAccountMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsAccountMenuOpen(false);
        accountToggleRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAccountMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const menuToggle = menuToggleRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeMenuRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusableElements =
        menuSheetRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not(:disabled)'
        );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      menuToggle?.focus();
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsAccountMenuOpen(false);
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      closeMenu();
    } catch (error) {
      showToast(getAuthErrorMessage(error, 'Could not sign out.'));
    }
  };

  const navigationLinksContent = (
    <>
      {navigationLinks.map(({ label, to, end }) => (
        <NavLink
          className={({ isActive }) =>
            `site-navigation__link ${isActive ? 'is-active' : ''}`
          }
          key={to}
          to={to}
          end={end}
          onClick={closeMenu}
        >
          {label}
        </NavLink>
      ))}
    </>
  );

  const themeToggle = (
    <button
      className='site-navigation__theme-toggle'
      type='button'
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      aria-pressed={theme === 'dark'}
      onClick={() =>
        setTheme((currentTheme) =>
          currentTheme === 'dark' ? 'light' : 'dark'
        )
      }
    >
      <span aria-hidden='true'>{theme === 'dark' ? '☀' : '☾'}</span>
      <span className='site-navigation__theme-label'>
        {theme === 'dark' ? 'Light' : 'Dark'}
      </span>
    </button>
  );

  const accountActions =
    isReady &&
    (user ? (
      <div className='site-navigation__account'>
        <span className='site-navigation__email' title={user.email}>
          {user.email}
        </span>
        <button
          className='site-navigation__sign-out'
          type='button'
          onClick={() => void handleSignOut()}
        >
          Sign out
        </button>
      </div>
    ) : (
      <div className='site-navigation__auth-actions'>
        <Link
          className='site-navigation__sign-in'
          to='/login'
          onClick={closeMenu}
        >
          Sign in
        </Link>
        <Link
          className='site-navigation__register'
          to='/register'
          onClick={closeMenu}
        >
          Register <span aria-hidden='true'>↗</span>
        </Link>
      </div>
    ));

  const mobileAccountContent = isReady ? (
    accountActions
  ) : (
    <p className='site-account-menu__status'>Checking account…</p>
  );

  return (
    <header className='site-header'>
      <div className='content-width site-header__inner'>
        <Link className='site-brand' to='/' onClick={closeMenu}>
          <span className='site-brand__mark' aria-hidden='true'>
            DB
          </span>
          <span className='site-brand__text'>
            <span className='site-brand__kicker'>The</span>
            Daily Brief
          </span>
        </Link>

        <nav
          className='site-navigation site-navigation--desktop'
          aria-label='Primary navigation'
        >
          {navigationLinksContent}
        </nav>

        <div className='site-header__actions'>
          {themeToggle}
          <div className='site-header__account-actions'>{accountActions}</div>
          <div className='site-account-menu' ref={accountMenuRef}>
            <button
              aria-controls='site-account-menu-panel'
              aria-expanded={isAccountMenuOpen}
              aria-label='Account options'
              className='site-account-menu__toggle'
              ref={accountToggleRef}
              title='Account options'
              type='button'
              onClick={() => {
                setIsMenuOpen(false);
                setIsAccountMenuOpen((open) => !open);
              }}
            >
              <svg
                aria-hidden='true'
                fill='none'
                viewBox='0 0 24 24'
                xmlns='http://www.w3.org/2000/svg'
              >
                <circle cx='12' cy='8' r='3.25' />
                <path d='M5.5 20c.7-3.1 3.1-4.8 6.5-4.8s5.8 1.7 6.5 4.8' />
              </svg>
            </button>
            <section
              aria-labelledby='site-account-menu-title'
              className='site-account-menu__panel'
              hidden={!isAccountMenuOpen}
              id='site-account-menu-panel'
            >
              <p
                className='site-account-menu__title'
                id='site-account-menu-title'
              >
                Your account
              </p>
              {mobileAccountContent}
            </section>
          </div>

          <button
            className='site-header__menu-toggle'
            type='button'
            aria-label={
              isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={isMenuOpen}
            aria-controls='mobile-navigation'
            ref={menuToggleRef}
            onClick={() => {
              setIsAccountMenuOpen(false);
              setIsMenuOpen((open) => !open);
            }}
          >
            <span />
            <span />
          </button>
        </div>

        <div
          className='site-navigation-sheet-layer'
          hidden={!isMenuOpen}
          aria-hidden={!isMenuOpen}
        >
          <button
            className='site-navigation-sheet__backdrop'
            type='button'
            aria-label='Close navigation menu'
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={closeMenu}
          />
          <section
            aria-labelledby='mobile-navigation-title'
            aria-modal='true'
            className='site-navigation-sheet'
            id='mobile-navigation'
            ref={menuSheetRef}
            role='dialog'
          >
            <div className='site-navigation-sheet__header'>
              <p id='mobile-navigation-title'>Menu</p>
              <button
                aria-label='Close navigation menu'
                className='site-navigation-sheet__close'
                ref={closeMenuRef}
                type='button'
                onClick={closeMenu}
              >
                ×
              </button>
            </div>
            <nav
              className='site-navigation site-navigation--sheet'
              aria-label='Mobile navigation'
            >
              {navigationLinksContent}
            </nav>
          </section>
        </div>
      </div>
    </header>
  );
};

export default SiteNavigation;
