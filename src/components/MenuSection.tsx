import Image from "next/image";

interface MenuItem {
  name: string;
  description: string;
  priceRange: string;
  image: string;
  tag?: string;
}

const menuItems: MenuItem[] = [
  {
    name: "Pizza Burger",
    description:
      "Our iconic specialty — a cheesy burger patty wrapped in a freshly baked pizza crust, loaded with your choice of toppings. Available in Combo, Overload, Garlic Shrimp, Creamy Spinach, Hawaiian, Pepperoni, and more.",
    priceRange: "₱429 – ₱629",
    image: "/images/pizza-burger-board.png",
    tag: "Bestseller",
  },
  {
    name: "Regular Pizza",
    description:
      "Classic pizzas baked to golden perfection. Choose from Garlic Shrimp, Spinach, All Meat, Hawaiian, Pepperoni Mozzarella, Overload, and more — available in 10\" and 12\".",
    priceRange: "₱140 – ₱330",
    image: "/images/mixed-pizza.jpg",
    tag: "Must Try",
  },
  {
    name: "Tummy Yummy Meals",
    description:
      "A hearty combo that hits the spot — Pizza Burger with Chicken Tonkotsu and Pasta, served with fries and red iced tea. Perfect for when you want it all.",
    priceRange: "₱229 – ₱249",
    image: "/images/table-spread.jpg",
    tag: "Value Meal",
  },
  {
    name: "Loco Moco",
    description:
      "Juicy beef patty on a bed of fried rice, smothered in rich mushroom gravy and topped with a runny fried egg. Ultimate comfort food, Baguio style.",
    priceRange: "₱229",
    image: "/images/loco-moco.jpg",
  },
  {
    name: "Chicken Yakitori Rice",
    description:
      "Tender grilled chicken skewers glazed with savory yakitori sauce, served over garlic fried rice and garnished with fresh spring onions and sesame seeds.",
    priceRange: "₱189",
    image: "/images/chicken-yakitori-promo.jpg",
  },
  {
    name: "Chicken Karaage",
    description:
      "Crispy Japanese-style fried chicken bites served with fluffy white rice, a wedge of lemon, and creamy dipping sauce. Light, crunchy, and totally addicting.",
    priceRange: "₱179",
    image: "/images/chicken-karaage-promo.jpg",
  },
];

const pizzaBurgerFlavors = [
  "Combo (GS & CS) — ₱629",
  "Beef & Mushroom — ₱579",
  "Garlic Shrimp — ₱619",
  "Creamy Spinach — ₱619",
  "3 in 1 Pizza Burger — ₱589",
  "Mixed — ₱619",
  "Overload — ₱599",
  "2 in 1 Pizza Burger — ₱549",
  "Hawaiian — ₱539",
  "Pepperoni — ₱539",
  "Mozzarella — ₱519",
  "Plain Top — ₱429",
];

export default function MenuSection() {
  return (
    <section id="menu" className="py-20 md:py-28 bg-crust-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="badge mb-4">What We Serve</span>
          <h2 className="section-heading text-crust-dark mb-4">
            Our Featured <span className="text-crust-red">Menu</span>
          </h2>
          <p className="text-crust-gray-warm text-lg max-w-2xl mx-auto">
            Every item is made with love and loaded with flavor. Pick your
            craving and share the good vibes.
          </p>
        </div>

        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {item.tag && (
                  <div className="absolute top-3 right-3 bg-crust-red text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    {item.tag}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-black text-crust-dark text-xl leading-tight">
                    {item.name}
                  </h3>
                  <span className="text-crust-red font-bold text-sm whitespace-nowrap mt-1">
                    {item.priceRange}
                  </span>
                </div>
                <p className="text-crust-gray-warm text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pizza Burger flavor list */}
        <div className="bg-crust-red rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 text-[200px] leading-none font-black text-white pointer-events-none select-none">
            🍕
          </div>
          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                Pizza Burger Lineup
              </span>
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
                12 Flavors to Choose From
              </h3>
              <p className="text-white/80 text-base leading-relaxed mb-6">
                Can&apos;t decide? Get the Combo or the 3-in-1 and taste multiple
                flavors in one go. Your barkada will thank you.
              </p>
              <a
                href="https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-crust-red font-bold py-3 px-6 rounded-full hover:bg-crust-cream transition-colors shadow-lg"
              >
                Order on Facebook
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {pizzaBurgerFlavors.map((flavor) => (
                <div
                  key={flavor}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2.5"
                >
                  <span className="w-1.5 h-1.5 bg-crust-orange rounded-full flex-shrink-0" />
                  <span className="text-white text-sm font-medium">{flavor}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Drinks & Fries quick cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { icon: "☕", name: "Iced Coffee", price: "₱110", desc: "Caramel, White Mocha, Matcha, Mocha" },
            { icon: "🥤", name: "Drinks", price: "₱25–₱45", desc: "Coke, Sprite, Royal, Pineapple Juice" },
            { icon: "🍟", name: "French Fries", price: "₱45–₱85", desc: "Solo / Medium / Large" },
            { icon: "🍝", name: "Pasta", price: "Included in meals", desc: "Carbonara or Spaghetti with Tummy Yummy" },
          ].map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl p-5 text-center shadow hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-2">{item.icon}</div>
              <p className="font-bold text-crust-dark text-sm">{item.name}</p>
              <p className="text-crust-red font-bold text-sm mt-1">{item.price}</p>
              <p className="text-crust-gray-warm text-xs mt-1 leading-tight">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
