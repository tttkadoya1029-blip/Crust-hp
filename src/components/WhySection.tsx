import Image from "next/image";

const reasons = [
  {
    icon: "🧀",
    title: "Seriously Cheesy",
    description:
      "From the oozy pizza burger crust to the golden-topped regular pizzas — everything is loaded with real, melted cheese. One bite and you'll get it.",
    color: "bg-amber-50 border-amber-200",
    iconBg: "bg-amber-100",
  },
  {
    icon: "👫",
    title: "Perfect for Barkada",
    description:
      "Big sharing portions, multiple flavors to mix and match. Bring your crew and share the cravings — that's what Beyond D' Crust is all about.",
    color: "bg-rose-50 border-rose-200",
    iconBg: "bg-rose-100",
  },
  {
    icon: "💸",
    title: "Sulit & Affordable",
    description:
      "Great food doesn't have to break the bank. From ₱140 pizzas to ₱629 loaded pizza burgers, every peso is worth it.",
    color: "bg-green-50 border-green-200",
    iconBg: "bg-green-100",
  },
  {
    icon: "🥡",
    title: "Dine In, Takeout, Delivery",
    description:
      "Whether you're chilling inside our cozy Baguio spot or taking your order home, the food hits the same. Fresh, hot, and always satisfying.",
    color: "bg-blue-50 border-blue-200",
    iconBg: "bg-blue-100",
  },
  {
    icon: "🌿",
    title: "Baguio Chill Vibes",
    description:
      "Located in the heart of Upper Bonifacio, our store has the relaxed, cozy atmosphere that matches Baguio's cool mountain energy.",
    color: "bg-teal-50 border-teal-200",
    iconBg: "bg-teal-100",
  },
  {
    icon: "🍽️",
    title: "Comfort Food Done Right",
    description:
      "From Loco Moco to Chicken Yakitori Rice — our menu goes beyond pizza to satisfy all your comfort food cravings anytime of day.",
    color: "bg-purple-50 border-purple-200",
    iconBg: "bg-purple-100",
  },
];

export default function WhySection() {
  return (
    <section className="py-20 md:py-28 bg-crust-dark relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, #F5A623 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-crust-orange/20 text-crust-orange text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Why Customers Love Us
          </span>
          <h2 className="section-heading text-white mb-4">
            6 Reasons to Visit
            <span className="text-crust-orange block">Beyond D&apos; Crust</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Good food, great price, and the kind of vibe you actually want to be in.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className={`rounded-3xl p-6 border ${reason.color} hover:scale-[1.02] transition-transform duration-200`}
            >
              <div className={`w-14 h-14 ${reason.iconBg} rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-sm`}>
                {reason.icon}
              </div>
              <h3 className="font-black text-crust-dark text-lg mb-2">
                {reason.title}
              </h3>
              <p className="text-crust-gray-warm text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Social proof banner */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0">
            <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-crust-orange shadow-2xl">
              <Image
                src="/images/logo.jpg"
                alt="Beyond D' Crust Logo"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="text-center md:text-left">
            <p className="text-crust-orange font-bold text-sm uppercase tracking-wider mb-2">
              Est. 2020 • Taytay Main Branch • Baguio City Branch
            </p>
            <h3 className="text-white font-black text-2xl md:text-3xl mb-3 leading-tight">
              From Taytay to Baguio, the same
              <span className="text-crust-orange"> cheesy love</span>
            </h3>
            <p className="text-white/60 text-base leading-relaxed max-w-xl">
              Beyond D&apos; Crust started as a bold idea in Taytay, Rizal. Today, we&apos;re
              bringing that same passion for fun, affordable, and cheesy comfort food
              to everyone in Baguio City and beyond.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
