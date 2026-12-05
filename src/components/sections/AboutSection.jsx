export default function AboutSection() {
  return (
    <section id="about" className="w-full py-12 sm:py-16 lg:py-20 px-6 sm:px-8 bg-transparent">
      <div className="max-w-2xl sm:max-w-3xl mx-auto text-center">
        {/* Top Gold Accent Bar */}
        <span aria-hidden="true" className="block mx-auto mb-3 h-0.5 w-10 bg-[#d4af37]" />

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-navy-900 [text-wrap:balance]">
          About Us
        </h2>

        <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-5 text-base sm:text-lg leading-relaxed sm:leading-8 text-navy-700 [text-wrap:pretty]">
          <p className="font-medium">
            Welcome to Al Falah Hardware &amp; Sanitary, your trusted destination for quality hardware, sanitary and plumbing solutions.
          </p>
          <p>
            We offer a wide range of reliable products at competitive prices to meet the needs of plumbers, contractors, builders, retailers and homeowners. With a commitment to quality, honest business practices and customer satisfaction, we strive to deliver value with every purchase.
          </p>
          <p className="font-semibold text-navy-900">
            Your trust is our strength, and your satisfaction is our priority.
          </p>
        </div>
      </div>
    </section>
  );
}
