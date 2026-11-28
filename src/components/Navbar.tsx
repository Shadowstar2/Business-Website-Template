import React, { useState } from 'react';
import { Phone, MessageSquare, Mail, Menu, X, Shield } from 'lucide-react';
import { clientConfig } from '../config/client';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Generate initials for brand monogram
  const initials = clientConfig.businessName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join('');

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Hours & Areas', href: '#areas-hours' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all duration-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo / Monogram & Name */}
          <a href="#" className="flex min-w-0 items-center gap-2 sm:gap-3 group focus:outline-none focus:ring-2 focus:ring-sky-500 rounded-lg p-1">
            <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg tracking-wider shadow-md group-hover:bg-sky-600 transition-colors">
              {initials}
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="font-extrabold text-slate-900 text-lg leading-tight tracking-tight group-hover:text-sky-600 transition-colors line-clamp-1">
                {clientConfig.businessName}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1 truncate">
                <Shield className="w-3 h-3 text-sky-600 shrink-0 inline" />
                {clientConfig.tradeCategory}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-sky-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {clientConfig.smsHref && (
              <a
                href={clientConfig.smsHref}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-200 text-slate-700 hover:text-sky-600 hover:border-sky-300 font-semibold text-sm bg-white shadow-2xs transition-all"
                title="Send SMS"
              >
                <MessageSquare className="w-4 h-4 text-sky-600" />
                <span>Text</span>
              </a>
            )}
            <a
              href={clientConfig.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-sm hover:shadow transition-all focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <Phone className="w-4 h-4 text-sky-100 animate-pulse" />
              <span>{clientConfig.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 font-bold text-sm hover:border-sky-600 hover:text-sky-600 bg-white shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 pt-3 pb-6 space-y-3">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-md text-base font-semibold text-slate-800 hover:bg-slate-50 hover:text-sky-600 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <a
                href={clientConfig.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white font-bold text-base shadow active:bg-emerald-700"
              >
                <Phone className="w-5 h-5" />
                <span>Call {clientConfig.phoneDisplay}</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                {clientConfig.smsHref && (
                  <a
                    href={clientConfig.smsHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-sky-300 bg-sky-50 text-sky-800 font-bold text-sm active:bg-sky-100"
                  >
                    <MessageSquare className="w-4 h-4 text-sky-600" />
                    <span>Text Us</span>
                  </a>
                )}
                <a
                  href={clientConfig.emailHref}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-bold text-sm active:bg-slate-100 ${
                    !clientConfig.smsHref ? 'col-span-2' : ''
                  }`}
                >
                  <Mail className="w-4 h-4 text-slate-600" />
                  <span>Email Us</span>
                </a>
              </div>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-white font-bold text-base shadow active:bg-slate-800"
              >
                <span>Direct Contact Options</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
