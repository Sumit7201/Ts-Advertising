import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS, SERVICES_DROPDOWN } from '../data/siteData';

export default function Header({ onOpenQuote, onOpenCall }) {
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  const isHome = location.pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_18px_rgba(16,13,38,0.06)] border-b border-brand-border/80'
          : 'bg-white border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-container items-center justify-between px-5 sm:px-8 lg:px-[5%]">
        <BrandLogo />

        <nav className="hidden lg:flex items-center gap-8 xl:gap-9" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = location.pathname === item.path;

            if (item.hasDropdown) {
              return (
                <div
                  key={item.path}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      to={item.path}
                      className={`nav-link-underline relative py-1.5 text-[14px] transition-colors ${
                        isActive
                          ? 'is-active font-semibold text-brand-primary'
                          : 'font-medium text-brand-heading hover:text-brand-primary'
                      }`}
                    >
                      {item.label}
                    </Link>
                    {!isHome && (
                      <button
                        type="button"
                        onClick={() => setDropdownOpen((v) => !v)}
                        aria-label="Services menu"
                        aria-expanded={dropdownOpen}
                        className={`p-0.5 transition-transform duration-200 ${
                          isActive ? 'text-brand-primary' : 'text-brand-heading hover:text-brand-primary'
                        } ${dropdownOpen ? 'rotate-180' : ''}`}
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {dropdownOpen && (
                    <div className="absolute left-1/2 top-full w-[260px] -translate-x-1/2 pt-2.5">
                      <div className="animate-panel rounded-2xl border border-brand-border bg-white p-2 shadow-[0_14px_38px_rgba(86,36,200,0.12)]">
                        {SERVICES_DROPDOWN.map((svc) => (
                          <Link
                            key={svc.id}
                            to={`/services#${svc.id}`}
                            className="block rounded-xl px-3.5 py-2 text-[13.5px] font-medium text-brand-heading transition-colors hover:bg-brand-lavender hover:text-brand-primary"
                          >
                            {svc.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link-underline relative py-1.5 text-[14px] transition-colors ${
                  isActive
                    ? 'is-active font-semibold text-brand-primary'
                    : 'font-medium text-brand-heading hover:text-brand-primary'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {!isHome && (
            <button
              type="button"
              onClick={onOpenCall}
              aria-label="Request a call"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#8E72DF] text-brand-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-lavender"
            >
              <Phone className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onOpenQuote}
            className="btn-purple-pill inline-flex h-[40px] items-center gap-2 rounded-full px-5 text-[13.5px] font-semibold"
          >
            <span>Get a Quote</span>
            <ArrowRight className="btn-arrow h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border text-brand-heading transition-colors hover:bg-brand-lavender lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="animate-panel border-t border-brand-border bg-white px-5 pb-6 pt-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = location.pathname === item.path;
              if (item.hasDropdown) {
                return (
                  <div key={item.path}>
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.path}
                        className={`flex-1 rounded-xl px-3 py-2.5 text-[15px] font-semibold transition-colors ${
                          isActive ? 'bg-brand-lavender text-brand-primary' : 'text-brand-heading'
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((v) => !v)}
                        aria-label="Expand Services"
                        aria-expanded={mobileServicesOpen}
                        className="p-2.5 text-brand-heading"
                      >
                        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <div className="ml-3 mt-1 flex flex-col gap-1 border-l-2 border-brand-lavender pl-3">
                        {SERVICES_DROPDOWN.map((svc) => (
                          <Link
                            key={svc.id}
                            to={`/services#${svc.id}`}
                            className="rounded-lg px-2 py-2 text-[13.5px] text-brand-body hover:text-brand-primary"
                          >
                            {svc.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`rounded-xl px-3 py-2.5 text-[15px] font-semibold transition-colors ${
                    isActive ? 'bg-brand-lavender text-brand-primary' : 'text-brand-heading'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-brand-border pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCall();
              }}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-brand-primary text-[14px] font-semibold text-brand-primary transition-colors hover:bg-brand-lavender"
            >
              <Phone className="h-4 w-4" />
              <span>Request a Call</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="btn-purple-pill flex h-11 w-full items-center justify-center gap-2 rounded-full text-[14px] font-semibold"
            >
              <span>Get a Quote</span>
              <ArrowRight className="btn-arrow h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
