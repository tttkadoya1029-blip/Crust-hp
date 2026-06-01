import Image from "next/image";

export default function CTASection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/pizza-burger-promo.jpg"
          alt="Hot Delicious Pizza Burger"
          fill
          className="object-cover object-center"
          quality={80}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-crust-red/90 via-crust-red/80 to-black/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
        {/* Pizza emoji floating */}
        <div className="text-6xl mb-6 animate-float inline-block">🍕</div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-6 drop-shadow-xl">
          Your Next Cheat Day
          <span className="block text-crust-orange">Starts Here.</span>
        </h2>

        <p className="text-white/85 text-lg sm:text-xl leading-relaxed mb-4 max-w-2xl mx-auto">
          Whether you&apos;re treating your barkada, satisfying a late-night craving,
          or just need something warm and cheesy after a cold Baguio day —
        </p>
        <p className="text-crust-orange font-bold text-xl mb-10">
          Beyond D&apos; Crust has got you covered.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#location"
            className="bg-white text-crust-red font-black py-4 px-10 rounded-full text-lg hover:bg-crust-cream transition-all duration-200 shadow-2xl hover:-translate-y-0.5 w-full sm:w-auto"
          >
            Visit Us in Baguio
          </a>
          <a
            href="https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full text-base transition-all duration-200 shadow-xl hover:-translate-y-0.5 w-full sm:w-auto"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                clipRule="evenodd"
              />
            </svg>
            Message Us on Facebook
          </a>
        </div>

        {/* Address quick reference */}
        <div className="mt-10 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 text-white/80 text-sm">
          <svg className="w-4 h-4 text-crust-orange flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          237 Avenue by GAV Bldg., Upper Bonifacio, Baguio City (near Gate 4 of SLU)
        </div>
      </div>
    </section>
  );
}
