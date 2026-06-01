"use client";

import Image from "next/image";
import { useState } from "react";

const galleryImages = [
  {
    src: "/images/pizza-burger-board.png",
    alt: "Pizza Burger on wooden board",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/beef-mushroom-pizza.jpg",
    alt: "Beef and mushroom pizza with box",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/mixed-pizza.jpg",
    alt: "Mixed toppings pizza",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/creamy-spinach-burger.jpg",
    alt: "Creamy spinach pizza burger",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/pizza-burger-slice.jpg",
    alt: "Pizza burger slices close-up",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/all-meat-pizza.jpg",
    alt: "All meat pizza",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/loco-moco.jpg",
    alt: "Loco Moco comfort dish",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/pizza-burger-held.jpg",
    alt: "Pizza burger being held",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/hawaiian-pizza.jpg",
    alt: "Hawaiian pizza",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/storefront.png",
    alt: "Beyond D' Crust Baguio City storefront",
    span: "col-span-2 row-span-1",
  },
  {
    src: "/images/interior-1.png",
    alt: "Restaurant interior dining area",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/mozzarella-pizza.jpg",
    alt: "Mozzarella pizza",
    span: "col-span-1 row-span-1",
  },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="badge mb-4">Food Porn</span>
          <h2 className="section-heading text-crust-dark mb-4">
            Look at All That <span className="text-crust-red">Cheese</span>
          </h2>
          <p className="text-crust-gray-warm text-lg max-w-xl mx-auto">
            Fresh from the kitchen to your feed. Tag us when you visit!
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-300 ${
                i === 0 ? "row-span-2 col-span-1" : ""
              } ${i === 9 ? "col-span-2 md:col-span-2" : ""}`}
              style={{
                aspectRatio:
                  i === 0 ? "1 / 2.1" : i === 9 ? "2 / 1" : "1 / 1",
              }}
              onClick={() => setLightbox(img.src)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Facebook CTA */}
        <div className="mt-12 text-center">
          <p className="text-crust-gray-warm mb-4">
            Follow us on Facebook for daily food photos, promos, and updates!
          </p>
          <a
            href="https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-colors shadow-lg"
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
            Follow Beyond D&apos; Crust Baguio
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 rounded-full p-2 transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative max-w-3xl w-full max-h-[85vh] aspect-square">
            <Image
              src={lightbox}
              alt="Gallery photo"
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
        </div>
      )}
    </section>
  );
}
