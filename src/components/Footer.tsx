import React from 'react';
import { Phone, MessageSquare, Mail, MapPin, Shield, Clock } from 'lucide-react';
import { clientConfig } from '../config/client';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Business Info Column */}
          <div className="lg:col-span-2">
            <div className="text-white font-extrabold text-xl tracking-tight mb-2">
              {clientConfig.businessName}
            </div>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed max-w-sm">
              {clientConfig.tagline}
            </p>

            {clientConfig.licenseNumber && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-semibold mb-4">
                <Shield className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{clientConfig.licenseNumber}</span>
              </div>
            )}

            <div className="text-xs text-slate-500">
              [Add a brief description of your business and relevant credentials.]
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#areas-hours" className="hover:text-white transition-colors">
                  Service Areas & Hours
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <a href={clientConfig.phoneHref} className="text-white font-semibold hover:text-sky-300 transition-colors">
                  Call: {clientConfig.phoneDisplay}
                </a>
              </li>
              {clientConfig.smsHref && (
                <li className="flex items-start gap-2.5">
                  <MessageSquare className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <a href={clientConfig.smsHref} className="hover:text-white transition-colors">
                    Text: {clientConfig.phoneDisplay}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <a href={clientConfig.emailHref} className="hover:text-white transition-colors break-all">
                  {clientConfig.email}
                </a>
              </li>
              {clientConfig.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>{clientConfig.address}</span>
                </li>
              )}
              <li className="flex items-start gap-2.5 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>[Add business hours or availability]</span>
              </li>
            </ul>
          </div>

          {/* Service Areas Column */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Service Regions
            </h4>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {clientConfig.serviceAreas.map((area, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {currentYear} {clientConfig.businessName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Clean Code & Static Speed</span>
            <span>•</span>
            <a href="mailto:shadowstardev@gmail.com" className="hover:text-white transition-colors">Made by Shadowstar2</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
