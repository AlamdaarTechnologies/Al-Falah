import {
  Target,
  Lightbulb,
  BadgeCheck,
  Handshake,
  Smile,
  Tag,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

const values = [
  { title: 'Quality First', desc: 'Providing reliable products that deliver value.', icon: BadgeCheck },
  { title: 'Trust & Honesty', desc: 'Building relationships through transparency and integrity.', icon: Handshake },
  { title: 'Customer Satisfaction', desc: 'Understanding and prioritising customer needs.', icon: Smile },
  { title: 'Competitive Pricing', desc: 'Offering quality products at fair prices.', icon: Tag },
  { title: 'Reliability', desc: 'Delivering dependable products and consistent service.', icon: ShieldCheck },
  { title: 'Continuous Growth', desc: 'Improving our products, services and business every day.', icon: TrendingUp },
];

// Coloured strip + icon, small "OUR" label, large heading, text.
const blocks = [
  {
    id: 'mission',
    word: 'Mission',
    icon: Target,
    strip: 'bg-navy-900',
    paragraphs: [
      'To provide quality hardware, sanitary and plumbing products at competitive prices while ensuring reliable service and customer satisfaction.',
      "We strive to make every customer's purchasing experience simple, convenient and valuable.",
    ],
  },
  {
    id: 'vision',
    word: 'Vision',
    icon: Lightbulb,
    strip: 'bg-teal-600',
    paragraphs: [
      'To become a trusted and recognised name in the hardware, sanitary and plumbing industry.',
      'We aim to expand our product range, strengthen customer relationships and grow through continuous improvement, quality and commitment.',
    ],
  },
];

function OurHeading({ word, labelColor = 'text-teal-600' }) {
  return (
    <h2 className="uppercase leading-none">
      <span className={`block text-lg sm:text-2xl font-semibold tracking-[0.2em] ${labelColor}`}>Our</span>
      <span className="block mt-1 text-[clamp(2.5rem,12vw,6rem)] font-black tracking-tight text-navy-900">{word}</span>
    </h2>
  );
}

export default function MissionSection() {
  return (
    <section id="mission" className="bg-[#F4F8F7] py-16 sm:py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-teal-600/30">
        {blocks.map((b) => {
          const Icon = b.icon;
          return (
            <div
              key={b.id}
              id={b.id === 'mission' ? undefined : b.id}
              className="flex gap-5 sm:gap-8 lg:gap-10 py-10 sm:py-14 first:pt-0"
            >
              <div className={`${b.strip} w-14 sm:w-20 lg:w-24 shrink-0 flex items-start justify-center pt-5 sm:pt-7 rounded-sm`}>
                <Icon aria-hidden="true" className="w-7 h-7 sm:w-10 sm:h-10 text-white" />
              </div>

              <div className="min-w-0 flex-1">
                <OurHeading word={b.word} />
                <div className="mt-4 sm:mt-6 max-w-2xl space-y-3 sm:space-y-4 text-base sm:text-lg leading-relaxed text-slate-600">
                  {b.paragraphs.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}

        {/* Values: vertical blocks matching Mission & Vision */}
        <div id="values" className="pt-10 sm:pt-14">
          <div className="flex gap-5 sm:gap-8 lg:gap-10">
            <div
              aria-hidden="true"
              className="bg-[#08777A] w-14 sm:w-20 lg:w-24 shrink-0 rounded-sm"
            />
            <div className="min-w-0 flex-1">
              <OurHeading word="Values" labelColor="text-[#08777A]" />
            </div>
          </div>

          <ul className="mt-8 sm:mt-10 divide-y divide-[#08777A]/20">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <li
                  key={v.title}
                  className="flex gap-5 sm:gap-8 lg:gap-10 py-6 sm:py-8 first:pt-0 last:pb-0"
                >
                  <div className="bg-[#08777A] w-14 sm:w-20 lg:w-24 shrink-0 flex items-start justify-center py-4 sm:py-5 rounded-sm">
                    <Icon aria-hidden="true" className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] font-black uppercase tracking-tight text-navy-900 leading-tight">
                      {v.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
                      {v.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
