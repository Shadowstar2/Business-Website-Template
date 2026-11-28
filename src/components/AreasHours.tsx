import React from 'react';
import { MapPin, Clock, ShieldCheck, PhoneCall, CheckCircle } from 'lucide-react';
import { clientConfig } from '../config/client';

export const AreasHours: React.FC = () => {
  return (
    <section id="areas-hours" className="py-20 bg-white border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Service Areas */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full mb-4">
                <MapPin className="w-3.5 h-3.5" />
                <span>Local Service Coverage</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Proudly Serving Your Neighborhood
              </h2>

              <p className="mt-4 text-slate-600 text-base leading-relaxed">
                We station stocked mobile service vans throughout the region to deliver prompt, dependable arrival times without excess dispatch delays.
              </p>

              {/* Service Areas Pills Grid */}
              <div className="mt-8 flex flex-wrap gap-2.5">
                {clientConfig.serviceAreas.map((town, idx) => (
                  <div
                    key={idx}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200/90 text-slate-800 font-semibold text-sm hover:border-sky-400 hover:bg-sky-50/50 hover:text-sky-800 transition-colors shadow-2xs"
                  >
                    <CheckCircle className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>{town}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Assistance Card */}
            <div className="mt-10 p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    Located just outside these towns?
                  </h4>
                  <p className="mt-1 text-sm text-slate-600">
                    We frequently accommodate customers in neighboring communities. Call{' '}
                    <a href={clientConfig.phoneHref} className="font-semibold text-sky-700 hover:underline">
                      {clientConfig.phoneDisplay}
                    </a>{' '}
                    to verify immediate schedule availability.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Hours & Licensing */}
          <div className="lg:col-span-6 bg-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-800">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-slate-800 text-sky-400 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Business Hours & Availability
                </h3>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                  Prompt Dispatches
                </p>
              </div>
            </div>

            {/* Hours Table */}
            <div className="divide-y divide-slate-800 border-t border-b border-slate-800 py-1">
              {clientConfig.hours.map((schedule, i) => (
                <div key={i} className="py-3.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-300">
                    {schedule.days}
                  </span>
                  <span className="font-bold text-white bg-slate-800/80 px-3 py-1 rounded-md text-xs sm:text-sm">
                    {schedule.time}
                  </span>
                </div>
              ))}
            </div>

            {/* License & Credentials Section */}
            {clientConfig.licenseNumber && (
              <div className="mt-8 pt-6 border-t border-slate-800 flex items-start gap-3.5 bg-slate-800/40 p-4 rounded-xl">
                <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Official State Licensing & Insurance
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {clientConfig.licenseNumber}
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    Fully insured with $2,000,000 general liability and workers' compensation coverage.
                  </div>
                </div>
              </div>
            )}

            {/* Address if present */}
            {clientConfig.address && (
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Headquarters: {clientConfig.address}</span>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
