import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/storefront.png"
          alt="Beyond D' Crust Baguio City storefront"
          fill
          className="object-cover object-center"
          priority
          quality={85}
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        {/* Warm red tint at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-crust-red/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center text-white py-24 pt-32">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-crust-orange/90 backdrop-blur-sm text-white text-xs font-bold px-4 py-2 rounded-full mb-6 shadow-lg animate-fade-in">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
          Now Open in Baguio City
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 drop-shadow-xl animate-slide-up">
          Cheesy, Loaded &amp;
          <span className="block text-crust-orange">Made for Sharing</span>
        </h1>

        {/* Sub-headline */}
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-medium mb-4 max-w-2xl mx-auto leading-relaxed">
          Pizza Burgers, Pizzas, and comfort food your barkada will love —
          right here in Baguio City.
        </p>
        <p className="text-sm sm:text-base text-crust-orange font-semibold mb-10 tracking-wide">
          Beyond D&apos; Crust • Est. 2020 • Baguio City Branch
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            className="btn-primary text-base px-8 py-4 shadow-xl w-full sm:w-auto"
          >
            View Menu
          </a>
          <a
            href="#location"
            className="btn-outline-white text-base px-8 py-4 w-full sm:w-auto"
          >
            Visit Us
          </a>
          <a
            href="https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base px-8 py-4 rounded-full transition-all duration-200 shadow-xl w-full sm:w-auto"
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

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 animate-bounce">
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Floating food preview cards — desktop only */}
      <div className="hidden lg:block absolute bottom-0 left-8 z-10 animate-float">
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-3 shadow-2xl">
          <div className="relative w-28 h-28 rounded-xl overflow-hidden">
            <Image
              src="/images/pizza-burger-board.png"
              alt="Pizza Burger"
              fill
              className="object-cover"
            />
          </div>
          <p className="text-white text-xs font-bold mt-2 text-center">Pizza Burger</p>
        </div>
      </div>
      <div className="hidden lg:block absolute bottom-0 right-8 z-10 animate-float stagger-2">
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-3 shadow-2xl">
          <div className="relative w-28 h-28 rounded-xl overflow-hidden">
            <Image
              src="/images/mixed-pizza.jpg"
              alt="Mixed Pizza"
              fill
              className="object-cover"
            />
          </div>
          <p className="text-white text-xs font-bold mt-2 text-center">Regular Pizza</p>
        </div>
      </div>
    </section>
  );
}
