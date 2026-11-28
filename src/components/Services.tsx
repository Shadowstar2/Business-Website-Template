import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { clientConfig } from '../config/client';
import { DynamicIcon } from './DynamicIcon';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-50 border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100/70 border border-sky-200 px-3 py-1 rounded-full">
            Complete Trade Solutions
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Services Built on Craftsmanship & Integrity
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            From routine fixtures to emergency repairs, every job is handled by licensed professionals equipped with state-of-the-art diagnostic tools.
          </p>
        </div>

        {/* 3-Column Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clientConfig.services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-7 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-sky-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Icon Container */}
                <div className="w-13 h-13 w-12 h-12 rounded-xl bg-slate-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white flex items-center justify-center transition-colors mb-6 shadow-sm">
                  <DynamicIcon name={service.icon} className="w-6 h-6" />
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-slate-900 tracking-tight group-hover:text-sky-700 transition-colors">
                  {service.title}
                </h3>
                <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 group-hover:text-sky-800 transition-colors"
                >
                  <span>Book this service</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <span className="text-xs font-medium text-slate-400">
                  Upfront Pricing
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-14 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold text-slate-900">
              Not seeing the specific service you need?
            </h4>
            <p className="text-slate-600 text-sm mt-1">
              Our master tradespeople handle custom residential and light commercial projects across all service zones.
            </p>
          </div>
          <a
            href={clientConfig.phoneHref}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors shadow-sm"
          >
            <span>Ask a Master Technician</span>
          </a>
        </div>
      </div>
    </section>
  );
};
