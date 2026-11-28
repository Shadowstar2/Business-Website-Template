import React from 'react';
import { Phone, MessageSquare, Mail, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import { clientConfig } from '../config/client';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-slate-900 text-white scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-md">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 border border-sky-500/30 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
              <span>Direct Communication • Fast Response</span>
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Get in Touch Directly
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              No slow quote forms or automated phone trees. Connect straight with an on-duty master tradesperson via your preferred method.
            </p>
          </div>

          {/* Primary Action Button Grid (Mobile-First) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {/* 1. Call Button */}
            <a
              href={clientConfig.phoneHref}
              className="flex items-center justify-center sm:justify-start gap-3.5 p-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white shadow-lg shadow-emerald-950/40 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-400 min-h-[56px]"
            >
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div className="text-left">
                <div className="text-xs font-medium text-emerald-100 uppercase tracking-wider">
                  Call Us Anytime
                </div>
                <div className="text-base font-extrabold text-white">
                  {clientConfig.phoneDisplay}
                </div>
              </div>
            </a>

            {/* 2. Text Button (if smsHref is configured) */}
            {clientConfig.smsHref && (
              <a
                href={clientConfig.smsHref}
                className="flex items-center justify-center sm:justify-start gap-3.5 p-4 rounded-2xl bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white shadow-lg shadow-sky-950/40 transition-all focus:outline-none focus:ring-2 focus:ring-sky-400 min-h-[56px]"
              >
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-medium text-sky-100 uppercase tracking-wider">
                    Send a Text
                  </div>
                  <div className="text-base font-extrabold text-white">
                    {clientConfig.phoneDisplay}
                  </div>
                </div>
              </a>
            )}

            {/* 3. Email Button */}
            <a
              href={clientConfig.emailHref}
              className={`flex items-center justify-center sm:justify-start gap-3.5 p-4 rounded-2xl bg-slate-700/80 hover:bg-slate-600 active:bg-slate-700 text-white border border-slate-600 transition-all focus:outline-none focus:ring-2 focus:ring-slate-400 min-h-[56px] ${
                !clientConfig.smsHref ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center shrink-0 text-slate-300">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-left overflow-hidden">
                <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Email Inquiries
                </div>
                <div className="text-sm sm:text-base font-bold text-white truncate">
                  {clientConfig.email}
                </div>
              </div>
            </a>
          </div>

          {/* Service Areas & Regional Details */}
          <div className="pt-8 border-t border-slate-700/80">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Immediate Dispatch Available Across:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {clientConfig.serviceAreas.map((town, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-slate-300"
                    >
                      {town}
                    </span>
                  ))}
                </div>
              </div>

              {/* Guarantees note */}
              <div className="shrink-0 flex flex-col gap-2 text-xs text-slate-400">
                {clientConfig.licenseNumber && (
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{clientConfig.licenseNumber}</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>24/7 Priority Emergency Coverage</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
