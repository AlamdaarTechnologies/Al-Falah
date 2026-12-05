import { MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import { businessInfo } from '../../data/businessInfo';
import { divisions } from '../../data/solutions';
import { getDivisionInquiryUrl } from '../../utils/whatsapp';
import Button from '../common/Button';

/**
 * Site footer. Everything is centred on a single axis:
 * heading -> intro -> WhatsApp buttons -> contact details -> divider -> copyright.
 * The #contact id lives here so the navbar "Contact" link works on every screen.
 */
const YEAR = new Date().getFullYear();

export default function Footer() {
  const phoneHref = `tel:${businessInfo.phonePrimary.replace(/\s+/g, '')}`;

  const contactLink =
    'inline-flex items-center justify-center gap-2.5 text-slate-200 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded';

  return (
    <footer
      id="contact"
      className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 border-t-4 border-teal-600 text-center"
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-6 pt-12 sm:pt-16 pb-8 sm:pb-10 flex flex-col items-center">
        <span aria-hidden="true" className="block mb-4 h-0.5 w-10 rounded-full bg-teal-500" />

        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
          Get in Touch With Us
        </h2>
        <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300 [text-wrap:balance]">
          Have a requirement or looking for the right products? Get in touch with our team for product enquiries, assistance and reliable support.
        </p>

        {/* WhatsApp buttons */}
        <div className="mt-8 flex w-full flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          {divisions.map((d) => (
            <Button
              key={d.id}
              as="a"
              href={getDivisionInquiryUrl(d.shortName)}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="md"
              icon={MessageCircle}
              className="w-full sm:w-auto font-bold"
            >
              WhatsApp: {d.shortName}
            </Button>
          ))}
        </div>

        {/* Contact details */}
        <ul className="mt-10 flex flex-col items-center gap-4 text-sm sm:text-base">
          <li>
            <a href={phoneHref} className={contactLink}>
              <Phone aria-hidden="true" className="w-4 h-4 shrink-0 text-teal-500" />
              <span>{businessInfo.phonePrimary}</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${businessInfo.email}`} className={`${contactLink} break-all`}>
              <Mail aria-hidden="true" className="w-4 h-4 shrink-0 text-teal-500" />
              <span>{businessInfo.email}</span>
            </a>
          </li>
          {businessInfo.address && (
            <li>
              <address className="not-italic max-w-xl text-slate-200 leading-relaxed [text-wrap:balance]">
                <MapPin aria-hidden="true" className="inline-block w-4 h-4 mr-2 -mt-0.5 align-middle text-teal-500" />
                <span>{businessInfo.address}</span>
              </address>
            </li>
          )}
        </ul>

        {/* Copyright */}
        <div className="mt-10 sm:mt-12 w-full border-t border-white/10 pt-6 text-xs sm:text-sm text-slate-400">
          <p>© {YEAR} {businessInfo.brandName}</p>
          <p className="mt-1">All marketing rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
