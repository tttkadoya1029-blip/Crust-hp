import Image from "next/image";

const highlights = [
  {
    icon: "🍕",
    title: "Pizza Burger — The OG",
    desc: "Our signature creation: a cheesy, saucy burger wrapped in a pizza crust. It's the best of both worlds.",
  },
  {
    icon: "🧀",
    title: "Real Cheesy Comfort",
    desc: "Everything is loaded with cheese because we believe life is better melted and golden.",
  },
  {
    icon: "👫",
    title: "Made for Barkada",
    desc: "Big portions, great prices. Sharing food is at the heart of what we do — eat together, crave together.",
  },
  {
    icon: "📍",
    title: "Now in Baguio City",
    desc: "A franchise of Beyond The Crust Taytay Main Branch — bringing the same love and flavors to the City of Pines.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden shadow-xl h-48 sm:h-64">
                  <Image
                    src="/images/pizza-burger-board.png"
                    alt="Pizza Burger at Beyond D' Crust"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-xl h-36 sm:h-48">
                  <Image
                    src="/images/interior-1.png"
                    alt="Beyond D' Crust Baguio City dining area"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative rounded-2xl overflow-hidden shadow-xl h-36 sm:h-48">
                  <Image
                    src="/images/creamy-spinach-burger.jpg"
                    alt="Creamy Spinach Pizza Burger"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-xl h-48 sm:h-64">
                  <Image
                    src="/images/table-spread.jpg"
                    alt="Food spread at Beyond D' Crust"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>

            {/* Est. badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-crust-red text-white font-black text-center py-3 px-6 rounded-2xl shadow-xl whitespace-nowrap">
              <p className="text-xs uppercase tracking-widest opacity-80">Established</p>
              <p className="text-2xl leading-tight">2020</p>
            </div>
          </div>

          {/* Text content */}
          <div className="lg:pl-4">
            <span className="badge mb-4">Our Story</span>
            <h2 className="section-heading text-crust-dark mb-6">
              Pizza, Burgers &amp;
              <span className="text-crust-red block">Comfort Food</span>
              Made for Sharing
            </h2>
            <p className="text-crust-gray-warm text-lg leading-relaxed mb-6">
              Beyond D&apos; Crust started with a simple idea: what if a burger
              had a pizza as its bun? The result? The legendary{" "}
              <strong className="text-crust-red">Pizza Burger</strong> — cheesy,
              loaded, and totally crave-worthy.
            </p>
            <p className="text-crust-gray-warm text-lg leading-relaxed mb-10">
              We&apos;re the Baguio City branch of Beyond The Crust Taytay Main Branch,
              bringing the same fun, affordable, and filling comfort food to the
              City of Pines. Whether you&apos;re hanging out with your barkada,
              grabbing takeout, or having a casual family meal — this is your
              kind of place.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-crust-cream rounded-2xl p-4 hover:shadow-md transition-shadow duration-200"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <h3 className="font-bold text-crust-dark text-sm mb-1">
                    {item.title}
                  </h3>
                  <p className="text-crust-gray-warm text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
