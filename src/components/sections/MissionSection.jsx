import {
  Target,
  Lightbulb,
  Gem,
} from 'lucide-react';

const values = [
  { title: 'Quality First', desc: 'Providing reliable products that deliver value.' },
  { title: 'Trust & Honesty', desc: 'Building relationships through transparency and integrity.' },
  { title: 'Customer Satisfaction', desc: 'Understanding and prioritising customer needs.' },
  { title: 'Competitive Pricing', desc: 'Offering quality products at fair prices.' },
  { title: 'Reliability', desc: 'Delivering dependable products and consistent service.' },
  { title: 'Continuous Growth', desc: 'Improving our products, services and business every day.' },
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
    <section id="mission" className="section-tint py-16 sm:py-20 lg:py-24">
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

        {/* Values: single continuous vertical icon block on the left, all values stacked on the right */}
        <div id="values" className="flex gap-5 sm:gap-8 lg:gap-10 pt-10 sm:pt-14">
          <div className="bg-[#08777A] w-14 sm:w-20 lg:w-24 shrink-0 flex items-start justify-center pt-5 sm:pt-7 rounded-sm">
            <Gem aria-hidden="true" className="w-7 h-7 sm:w-10 sm:h-10 text-white" />
          </div>

          <div className="min-w-0 flex-1">
            <OurHeading word="Values" labelColor="text-[#08777A]" />

            <ul className="mt-6 sm:mt-8 space-y-5 sm:space-y-6">
              {values.map((v) => (
                <li key={v.title}>
                  <h3 className="text-base sm:text-lg lg:text-xl font-black uppercase tracking-tight text-navy-900 leading-tight">
                    {v.title}
                  </h3>
                  <p className="mt-1 sm:mt-1.5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
                    {v.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
