import React from 'react';
import { Phone, MessageSquare, Mail, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import { clientConfig } from '../config/client';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-28">
      {/* Background Subtle Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none" 
        style={{ 
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', 
          backgroundSize: '24px 24px' 
        }} 
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Emergency Badge Pill */}
          {clientConfig.emergencyBadge && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-950/80 border border-sky-500/30 text-sky-300 text-xs sm:text-sm font-semibold mb-6 shadow-inner">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              <span>24/7 Emergency Dispatch Available</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-300">Fast Local Arrival</span>
            </div>
          )}

          {/* Main Headline & Value Proposition */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-5 sm:mb-6">
            {clientConfig.tagline}
          </h1>

          {/* Business Overview Description (Prominently displayed) */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed mb-8 max-w-2xl mx-auto text-balance">
            {clientConfig.description}
          </p>

          {/* Multi-Channel Direct Contact Action Buttons (Mobile-First) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-10 max-w-xl mx-auto">
            {/* 1. Call Button (Primary Solid) */}
            <a
              href={clientConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white font-bold text-base shadow-lg shadow-sky-600/30 hover:shadow-sky-500/40 transition-all focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              <Phone className="w-5 h-5 text-sky-200 shrink-0 animate-pulse" />
              <span>Call {clientConfig.phoneDisplay}</span>
            </a>

            {/* 2. Text Button (Secondary Tinted, shown when smsHref provided) */}
            {clientConfig.smsHref && (
              <a
                href={clientConfig.smsHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl bg-slate-800/90 hover:bg-slate-700 active:bg-slate-800 text-sky-300 hover:text-white border border-sky-500/30 hover:border-sky-400 font-bold text-base shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <MessageSquare className="w-5 h-5 text-sky-400 shrink-0" />
                <span>Text Us</span>
              </a>
            )}

            {/* 3. Email Button (Secondary Tinted) */}
            <a
              href={clientConfig.emailHref}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl bg-slate-800/90 hover:bg-slate-700 active:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 hover:border-slate-600 font-bold text-base shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-slate-500"
            >
              <Mail className="w-5 h-5 text-slate-300 shrink-0" />
              <span>Email Us</span>
            </a>
          </div>

          {/* License & Guarantees Trust Line */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-slate-400">
            {clientConfig.licenseNumber && (
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{clientConfig.licenseNumber}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>[Add a verified customer benefit]</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>[Add availability details]</span>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        {clientConfig.stats && clientConfig.stats.length > 0 && (
          <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-slate-800/80">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {clientConfig.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/60 rounded-xl p-4 sm:p-5 text-center transition-all hover:border-slate-600 hover:bg-slate-800"
                >
                  <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
