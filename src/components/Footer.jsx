import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { CONTACT_INFO, NAV_LINKS } from '../data/siteData';

export default function Footer() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isAbout = pathname === '/about';
  const isContact = pathname === '/contact';

  return (
    <footer className="bg-white pt-8 pb-6">
      <div className="mx-auto max-w-container px-5 sm:px-8 lg:px-[5%]">
        <div
          className={`grid grid-cols-1 gap-8 pb-8 md:grid-cols-2 ${
            isContact
              ? 'lg:grid-cols-[1.25fr_0.75fr_0.9fr_1.35fr_0.95fr]'
              : 'lg:grid-cols-[1.4fr_0.85fr_1.25fr_0.9fr]'
          } lg:gap-0`}
        >
          {/* Brand Column */}
          <div className="lg:pr-8">
            <BrandLogo variant="compact" />
            <p className="mt-3 max-w-[235px] text-[12.5px] leading-[1.55] text-brand-body">
              Creative Advertising Solutions for Modern Businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:border-l lg:border-brand-border lg:px-7">
            <h3 className="text-[13px] font-bold text-brand-heading">Quick Links</h3>
            <ul className="mt-2.5 space-y-1.5">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[12.5px] text-brand-body transition-colors hover:text-brand-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column (Shown specifically on Contact Page per Image 2!) */}
          {isContact && (
            <div className="lg:border-l lg:border-brand-border lg:px-7">
              <h3 className="text-[13px] font-bold text-brand-heading">Services</h3>
              <ul className="mt-2.5 space-y-1.5">
                {[
                  { label: 'Branding', hash: '#branding-identity' },
                  { label: 'Digital Marketing', hash: '#digital-marketing' },
                  { label: 'Web Development', hash: '#website-development' },
                  { label: 'Creative Design', hash: '#creative-design' },
                  { label: 'Campaigns', hash: '#campaign-management' },
                ].map((s) => (
                  <li key={s.label}>
                    <Link
                      to={`/services${s.hash}`}
                      className="text-[12.5px] text-brand-body transition-colors hover:text-brand-primary"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Get in Touch / Connect With Us */}
          <div className="lg:border-l lg:border-brand-border lg:px-7">
            <h3 className="text-[13px] font-bold text-brand-heading">
              {isAbout ? 'Connect With Us' : 'Get in Touch'}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {(isHome || isContact) && (
                <li>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="flex items-center gap-2.5 text-[12.5px] text-brand-body transition-colors hover:text-brand-primary"
                  >
                    <Phone className={`h-3.5 w-3.5 flex-shrink-0 ${isContact ? 'text-brand-primary' : 'text-brand-heading'}`} />
                    <span>{isHome ? 'Phone' : CONTACT_INFO.phone}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-2.5 text-[12.5px] text-brand-body transition-colors hover:text-brand-primary"
                >
                  <Mail className={`h-3.5 w-3.5 flex-shrink-0 ${isContact ? 'text-brand-primary' : 'text-brand-heading'}`} />
                  <span>{isHome ? 'Email' : CONTACT_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[12.5px] text-brand-body">
                <MapPin className={`mt-0.5 h-3.5 w-3.5 flex-shrink-0 ${isContact ? 'text-brand-primary' : 'text-brand-heading'}`} />
                <span>
                  {isHome
                    ? 'Location'
                    : isContact
                    ? CONTACT_INFO.fullAddress
                    : CONTACT_INFO.shortAddress}
                </span>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="lg:border-l lg:border-brand-border lg:pl-7">
            <h3 className="text-[13px] font-bold text-brand-heading">Follow Us</h3>
            <div className="mt-3 flex items-center gap-3">
              {[
                { label: 'Instagram', Icon: Instagram, href: 'https://instagram.com' },
                { label: 'Facebook', Icon: Facebook, href: 'https://facebook.com' },
                { label: 'LinkedIn', Icon: Linkedin, href: 'https://linkedin.com' },
                { label: 'YouTube', Icon: Youtube, href: 'https://youtube.com' },
              ].map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={
                    isContact
                      ? 'flex h-8 w-8 items-center justify-center rounded-lg border border-[#C6B7EE] bg-brand-lavender/60 text-brand-primary transition-colors hover:bg-brand-primary hover:text-white'
                      : 'text-brand-heading transition-colors hover:text-brand-primary'
                  }
                >
                  <Icon className="h-[17px] w-[17px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-brand-border pt-4 text-[11.5px] text-brand-muted sm:flex-row">
          <p>© 2026 TS-Advertising. All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            <Link to="/contact" className="hover:text-brand-primary transition-colors">
              Privacy Policy
            </Link>
            <span className="text-brand-border">|</span>
            <Link to="/contact" className="hover:text-brand-primary transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
