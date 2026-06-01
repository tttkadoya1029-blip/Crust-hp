import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://beyond-d-crust-baguio.vercel.app"),
  title: "Beyond D' Crust Baguio City | Pizza Burger & Comfort Food",
  description:
    "Beyond D' Crust Baguio City — home of the cheesy Pizza Burger, Regular Pizza, and comfort food made for barkada and family. Located at 237 Avenue by GAV Bldg., Upper Bonifacio, Baguio City.",
  keywords: [
    "Beyond D Crust",
    "Beyond the Crust",
    "pizza burger Baguio",
    "pizza Baguio City",
    "comfort food Baguio",
    "barkada food Baguio",
    "affordable food Baguio",
    "Upper Bonifacio Baguio",
  ],
  openGraph: {
    title: "Beyond D' Crust Baguio City | Pizza Burger & Comfort Food",
    description:
      "Cheesy Pizza Burgers, pizzas, and comfort food made for sharing. Visit us at 237 Avenue by GAV Bldg., Upper Bonifacio, Baguio City.",
    type: "website",
    locale: "en_PH",
    images: [
      {
        url: "/images/pizza-burger-promo.jpg",
        width: 1200,
        height: 630,
        alt: "Beyond D' Crust Baguio City - Hot Delicious Pizza Burger",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beyond D' Crust Baguio City",
    description: "Cheesy Pizza Burgers and comfort food in Baguio City!",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/images/logo.jpg" type="image/jpeg" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
