import React from 'react';
import { MapPin } from 'lucide-react';

export const LocalSeoRetentionSection: React.FC = () => {
  return (
    <section className="border-t border-slate-200 bg-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5500] uppercase tracking-wide">
              <MapPin className="w-3.5 h-3.5" />
              <span>North-East Adelaide Location</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Holden Hill Performance Lab
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Unit 4, 560 North East Road, Holden Hill SA 5088. Minutes from Tea Tree Gully, Modbury, Golden Grove, and Norwood.
            </p>
          </div>

          <div className="md:col-span-7 rounded-2xl overflow-hidden border border-slate-200 h-52 bg-slate-100">
            <iframe
              title="Northern Edge Footy North-East Adelaide Location Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=138.6400%2C-34.8650%2C138.7100%2C-34.8200&layer=mapnik&marker=-34.8439%2C138.6728"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
