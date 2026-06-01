import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-crust-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-crust-orange/40">
                <Image
                  src="/images/logo.jpg"
                  alt="Beyond D' Crust Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-black text-base leading-tight">Beyond D&apos; Crust</p>
                <p className="text-crust-orange text-xs font-semibold">Baguio City</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Cheesy pizza burgers, comfort food, and barkada vibes — right here
              in the City of Pines. Est. 2020.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-bold text-sm uppercase tracking-wider text-crust-orange mb-4">
              Quick Links
            </p>
            <ul className="space-y-2.5">
              {[
                { label: "View Menu", href: "#menu" },
                { label: "About Us", href: "#about" },
                { label: "Photo Gallery", href: "#gallery" },
                { label: "Visit Us", href: "#location" },
                {
                  label: "Facebook Page",
                  href: "https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/",
                  external: true,
                },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 bg-crust-red rounded-full group-hover:w-2 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-bold text-sm uppercase tracking-wider text-crust-orange mb-4">
              Contact &amp; Location
            </p>
            <div className="space-y-3 text-white/60 text-sm">
              <div className="flex gap-3 items-start">
                <svg className="w-4 h-4 text-crust-orange flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>237 Avenue by GAV Bldg., Ground Level, Upper Bonifacio, Baguio City (near Gate 4 of SLU)</span>
              </div>
              <div className="flex gap-3 items-center">
                <svg className="w-4 h-4 text-crust-orange flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
                <a
                  href="https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Beyond The Crust Baguio City
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Beyond D&apos; Crust Baguio City. A franchise of Beyond The Crust Taytay Main Branch.
          </p>
          <p className="text-white/30 text-xs">
            Made with ❤️ for Baguio foodies
          </p>
        </div>
      </div>
    </footer>
  );
}
