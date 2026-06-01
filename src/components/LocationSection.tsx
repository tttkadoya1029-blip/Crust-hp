import Image from "next/image";

const contactInfo = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Address",
    value: "237 Avenue by GAV Bldg., Ground Level, Upper Bonifacio, Baguio City (near Gate 4 of SLU)",
    action: null,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Hours",
    value: "Check our Facebook page for updated store hours",
    action: {
      label: "View on Facebook",
      href: "https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/",
    },
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
      </svg>
    ),
    label: "Facebook",
    value: "Beyond The Crust Baguio City",
    action: {
      label: "Visit our page",
      href: "https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/",
    },
  },
];

export default function LocationSection() {
  return (
    <section id="location" className="py-20 md:py-28 bg-crust-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="badge mb-4">Find Us</span>
          <h2 className="section-heading text-crust-dark mb-4">
            Come Visit Us in <span className="text-crust-red">Baguio City</span>
          </h2>
          <p className="text-crust-gray-warm text-lg max-w-xl mx-auto">
            We&apos;re conveniently located near Gate 4 of SLU. Drop by, dine in, or
            take out — we&apos;re ready to serve your cravings.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Contact Cards */}
          <div className="space-y-5">
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex gap-5 items-start"
              >
                <div className="w-12 h-12 bg-crust-red/10 rounded-xl flex items-center justify-center text-crust-red flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-crust-orange uppercase tracking-wider mb-1">
                    {item.label}
                  </p>
                  <p className="text-crust-dark font-medium text-sm leading-relaxed">
                    {item.value}
                  </p>
                  {item.action && (
                    <a
                      href={item.action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-crust-red font-semibold text-xs mt-2 hover:underline"
                    >
                      {item.action.label}
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Store exterior image */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl h-56">
              <Image
                src="/images/storefront.png"
                alt="Beyond D' Crust Baguio City store exterior"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-white font-bold text-sm">
                  Beyond D&apos; Crust Baguio City
                </p>
                <p className="text-white/80 text-xs">237 Avenue by GAV Bldg., Upper Bonifacio</p>
              </div>
            </div>

            {/* Get Directions button */}
            <a
              href="https://maps.google.com/?q=237+Avenue+by+GAV+Bldg+Upper+Bonifacio+Baguio+City"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full text-center block text-base"
            >
              Get Directions on Google Maps
            </a>
          </div>

          {/* Map embed */}
          <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-200 h-full min-h-[420px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d958.3!2d120.5953!3d16.4095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3391a16fb3ef6d8d%3A0xfdb1e5c4a86fbfc!2s237%20Avenue%20by%20GAV%20Bldg%2C%20Upper%20Bonifacio%2C%20Baguio%2C%20Benguet!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Beyond D' Crust Baguio City location on Google Maps"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
