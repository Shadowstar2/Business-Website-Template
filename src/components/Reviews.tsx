import React from 'react';
import { Star, Quote } from 'lucide-react';
import { clientConfig } from '../config/client';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-slate-50 border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100/70 border border-sky-200 px-3 py-1 rounded-full">
            Customer Testimonials
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Customers Say
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Add authentic customer feedback here to help visitors learn about your business.
          </p>
        </div>

        {/* 3-Column Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clientConfig.reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between relative"
            >
              <div>
                {/* Quotation Watermark */}
                <Quote className="w-8 h-8 text-slate-200 mb-3" />

                {/* Star Rating */}
                <div className="flex items-center gap-1 mb-4" aria-label={review.rating ? `${review.rating} out of 5 stars` : 'Add customer rating'}>
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className={`w-4 h-4 ${
                        starIndex < review.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-slate-200 text-slate-200'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-xs font-bold text-slate-700">{review.rating ? `${review.rating}.0` : '[Rating]'}</span>
                </div>

                {/* Review Text */}
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900 text-sm">
                    {review.author}
                  </div>
                  <div className="text-xs text-slate-500 font-medium">
                    {review.town}
                  </div>
                </div>

                <div className="text-xs font-medium text-slate-400">[Add only with permission]</div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Stats Indicator */}
        <div className="mt-14 max-w-md mx-auto text-center">
          <div className="inline-flex items-center gap-3 p-3 px-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex -space-x-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-6 h-6 rounded-full bg-amber-100 border border-white flex items-center justify-center">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                </div>
              ))}
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-700">
              Add your verified rating or remove this summary
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
