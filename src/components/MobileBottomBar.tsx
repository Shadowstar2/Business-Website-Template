import React from 'react';
import { Phone, MessageSquare, Mail } from 'lucide-react';
import { clientConfig } from '../config/client';

export const MobileBottomBar: React.FC = () => {
  return (
    <aside 
      aria-label="Mobile fast contact bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.12)]"
    >
      <div className={`grid ${clientConfig.smsHref ? 'grid-cols-3' : 'grid-cols-2'} gap-2 max-w-md mx-auto`}>
        {/* 1. Call Action (Solid Emerald) */}
        <a
          href={clientConfig.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white font-bold text-sm shadow-sm min-h-[48px] transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
          aria-label={`Call ${clientConfig.phoneDisplay}`}
        >
          <Phone className="w-4 h-4 shrink-0 animate-pulse" />
          <span>Call</span>
        </a>

        {/* 2. Text Action (Solid Sky, rendered when smsHref is present) */}
        {clientConfig.smsHref && (
          <a
            href={clientConfig.smsHref}
            className="inline-flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-sky-600 active:bg-sky-700 text-white font-bold text-sm shadow-sm min-h-[48px] transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500"
            aria-label="Send a text message"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>Text</span>
          </a>
        )}

        {/* 3. Email Action (Solid Slate Navy) */}
        <a
          href={clientConfig.emailHref}
          className="inline-flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-slate-900 active:bg-slate-800 text-white font-bold text-sm shadow-sm min-h-[48px] transition-colors focus:outline-none focus:ring-2 focus:ring-slate-700"
          aria-label={`Email ${clientConfig.email}`}
        >
          <Mail className="w-4 h-4 shrink-0 text-slate-300" />
          <span>Email</span>
        </a>
      </div>
    </aside>
  );
};
