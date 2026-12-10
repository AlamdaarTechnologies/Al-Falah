import { useState } from 'react';
import { MessageCircle, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { businessInfo } from '../../data/businessInfo';
import { divisions } from '../../data/solutions';
import { getDivisionInquiryUrl } from '../../utils/whatsapp';

/**
 * Site footer matching the three-tier layout:
 * 1. Centered CTA banner ("Let's Connect", primary green WhatsApp bar, department selector pills)
 * 2. Left-aligned Contact Information block (Call Us, Email Us, Visit Our Store)
 * 3. Centered Copyright bar
 */
const YEAR = new Date().getFullYear();

export default function Footer() {
  const [selectedDivision, setSelectedDivision] = useState(
    divisions[0]?.shortName || ''
  );

  const phoneHref = `tel:${businessInfo.phonePrimary.replace(/\s+/g, '')}`;

  const contactRowLink =
    'group flex items-start gap-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg';

  return (
    <footer
      id="contact"
      className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 border-t-4 border-teal-600 text-slate-200"
    >
      {/* Top CTA Section */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 sm:pt-12 pb-9 sm:pb-11 flex flex-col items-center text-center">
        <span
          aria-hidden="true"
          className="block mb-4 h-1 w-10 rounded-full bg-teal-500"
        />

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Let&apos;s Connect
        </h2>

        <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-slate-300 [text-wrap:balance]">
          Looking for quality hardware and sanitary products? Our team is here to help.
        </p>

        {/* Full-Width Primary WhatsApp CTA */}
        <a
          href={getDivisionInquiryUrl(selectedDivision)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0e9f6e] hover:bg-[#0b875d] active:scale-[0.99] px-6 py-4 text-base sm:text-lg font-semibold text-white shadow-lg shadow-black/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <MessageCircle aria-hidden="true" className="w-5 h-5 shrink-0" />
          <span>Chat With Us on WhatsApp</span>
          <ArrowUpRight aria-hidden="true" className="w-4 h-4 shrink-0 opacity-90" />
        </a>

        {/* Department Selector */}
        {divisions.length > 0 && (
          <div className="mt-5 flex flex-col items-center">
            <span className="text-xs sm:text-sm text-slate-400">
              Choose the department you need:
            </span>

            <div
              role="group"
              aria-label="Choose department for WhatsApp inquiry"
              className="mt-2.5 flex flex-wrap items-center justify-center gap-2.5"
            >
              {divisions.map((d) => {
                const isSelected = selectedDivision === d.shortName;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedDivision(d.shortName)}
                    aria-pressed={isSelected}
                    className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${isSelected
                        ? 'bg-white/10 border-teal-400 text-white shadow-sm'
                        : 'bg-white/[0.03] border-white/15 text-slate-200 hover:bg-white/[0.08] hover:border-white/30'
                      }`}
                  >
                    {d.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Middle Contact Information Section */}
      <div className="border-t border-white/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-10 text-left">
          <h3 className="text-lg sm:text-xl font-bold text-white">
            Contact Information
          </h3>

          <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-8">
            <li>
              <a href={phoneHref} className={contactRowLink}>
                <Phone
                  aria-hidden="true"
                  className="w-5 h-5 mt-2 shrink-0 text-teal-400"
                />
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm text-slate-400">
                    Call Us
                  </span>
                  <span className="mt-0.5 text-sm sm:text-base font-medium text-white group-hover:text-teal-300 transition-colors">
                    {businessInfo.phonePrimary}
                  </span>
                </div>
              </a>
            </li>

            <li>
              <a href={`mailto:${businessInfo.email}`} className={contactRowLink}>
                <Mail
                  aria-hidden="true"
                  className="w-5 h-5 mt-2 shrink-0 text-teal-400"
                />
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm text-slate-400">
                    Email Us
                  </span>
                  <span className="mt-0.5 text-sm sm:text-base font-medium text-white break-all group-hover:text-teal-300 transition-colors">
                    {businessInfo.email}
                  </span>
                </div>
              </a>
            </li>

            {businessInfo.address && (
              <li className="flex items-start gap-4 text-left">
                <MapPin
                  aria-hidden="true"
                  className="w-5 h-5 mt-2 shrink-0 text-teal-400"
                />
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm text-slate-400">
                    Visit Our Store
                  </span>
                  <address className="not-italic mt-0.5 text-sm sm:text-base font-medium text-white leading-relaxed">
                    {businessInfo.address}
                  </address>
                </div>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div className="border-t border-white/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-6 text-center text-xs sm:text-sm text-slate-400">
          <p>
            © {YEAR} {businessInfo.brandName}
          </p>
          <p className="mt-1">All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}