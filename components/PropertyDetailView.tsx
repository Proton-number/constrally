"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { Separator } from "@/components/ui/separator";

const ease = [0.2, 0.7, 0.2, 1] as const;

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const rise = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export interface PropertyImage {
  id: string;
  image_url: string;
  display_order: number;
}

interface PropertyDetailViewProps {
  title: string;
  location: string;
  price: string;
  sold: boolean;
  images: PropertyImage[];
  overview: string;
  features: string[];
  titleDoc: string;
  phone: string;
  whatsappHref: string;
  telHref: string;
}

export default function PropertyDetailView({
  title,
  location,
  price,
  sold,
  images,
  overview,
  features,
  titleDoc,
  phone,
  whatsappHref,
  telHref,
}: PropertyDetailViewProps) {
  const [active, setActive] = useState(0);

  const goPrev = () => setActive((i) => (i === 0 ? images.length - 1 : i - 1));
  const goNext = () => setActive((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <section className="min-h-screen bg-neutral-50 px-6 pb-24 pt-32 sm:pt-40 lg:pt-20">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-6xl"
      >
        <motion.div variants={rise}>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 font-serif text-xs font-medium uppercase tracking-wider text-neutral-500 transition hover:text-neutral-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Properties
          </Link>
        </motion.div>

        <motion.div variants={rise} className="mt-6">
          <h1 className="font-serif text-4xl font-medium uppercase leading-[1.05] tracking-tight text-neutral-900 md:text-6xl">
            {title}
          </h1>
          <p className="mt-4 flex items-center gap-1.5 font-serif text-base text-neutral-500">
            <MapPin className="h-4 w-4 shrink-0" />
            {location}
          </p>
        </motion.div>

        <motion.div variants={rise} className="mt-8">
          <Separator className="bg-neutral-900" />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Left: gallery + details */}
          <div className="lg:col-span-2">
            {/* Gallery */}
            <motion.div variants={rise}>
              <div className="relative aspect-4/3 w-full overflow-hidden bg-neutral-100">
                {images.length > 0 ? (
                  <Image
                    key={images[active].id}
                    src={images[active].image_url}
                    alt={`${title} photo ${active + 1}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className={`object-cover ${
                      sold ? "opacity-60 grayscale" : ""
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-serif text-xs uppercase tracking-wider text-neutral-400">
                    No image
                  </div>
                )}

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/85 text-neutral-900 backdrop-blur-sm transition hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/85 text-neutral-900 backdrop-blur-sm transition hover:bg-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
                  {images.map((img, idx) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setActive(idx)}
                      aria-label={`Show photo ${idx + 1}`}
                      className={`relative aspect-video overflow-hidden border-2 transition ${
                        idx === active
                          ? "border-[#091e3c]"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img.image_url}
                        alt=""
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Quick facts */}
            <motion.div
              variants={rise}
              className="mt-10 grid grid-cols-2 gap-6 border-y border-neutral-200 py-6"
            >
              <div>
                <p className="font-serif text-[10px] uppercase tracking-widest text-neutral-400">
                  {sold ? "Sold at" : "Price"}
                </p>
                <p
                  className={`mt-1 font-serif text-xl font-medium ${
                    sold ? "text-neutral-400 line-through" : "text-neutral-900"
                  }`}
                >
                  {price}
                </p>
              </div>
              <div>
                <p className="font-serif text-[10px] uppercase tracking-widest text-neutral-400">
                  Title Document
                </p>
                <p className="mt-1 font-serif text-xl font-medium text-neutral-900">
                  {titleDoc || "Verified Documentation"}
                </p>
              </div>
            </motion.div>

            {/* Overview */}
            <motion.div variants={rise} className="mt-10">
              <h2 className="font-serif text-xs font-semibold uppercase tracking-widest text-neutral-700">
                Overview
              </h2>
              <p className="mt-5 font-serif text-base leading-relaxed text-neutral-700">
                {overview}
              </p>
            </motion.div>

            {/* Features */}
            {features.length > 0 && (
              <motion.div variants={rise} className="mt-10">
                <h2 className="font-serif text-xs font-semibold uppercase tracking-widest text-neutral-700">
                  Property Features
                </h2>
                <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {features.map((item, idx) => (
                    <li
                      key={`${item}-${idx}`}
                      className="flex items-start gap-3 font-serif text-base text-neutral-700"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#091e3c]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>

          {/* Right: contact card */}
          <motion.aside variants={rise} className="lg:col-span-1">
            <div className="border border-neutral-200 bg-white p-6 lg:sticky lg:top-8">
              <h2 className="font-serif text-xl font-medium uppercase tracking-wide text-neutral-900">
                {title}
              </h2>
              <p className="mt-1 font-serif text-sm text-neutral-500">
                {location}
              </p>

              <Separator className="my-5 bg-neutral-200" />

              {sold ? (
                <>
                  <p className="font-serif text-sm leading-relaxed text-neutral-600">
                    This property has been sold. See what&apos;s still
                    available.
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <Link
                      href="/properties"
                      className="flex h-12 items-center justify-center bg-[#091e3c] font-serif text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#163b68]"
                    >
                      View Available Properties
                    </Link>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 items-center justify-center gap-2 border border-neutral-300 font-serif text-xs font-semibold uppercase tracking-wider text-neutral-900 transition hover:bg-neutral-100"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Ask About Similar Properties
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <p className="font-serif text-sm leading-relaxed text-neutral-600">
                    For viewings and enquiries, call or WhatsApp us on{" "}
                    <span className="font-medium text-neutral-900">
                      {phone}
                    </span>
                    .
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 items-center justify-center gap-2 bg-[#091e3c] font-serif text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#163b68]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp Enquiry
                    </a>
                    <a
                      href={telHref}
                      className="flex h-12 items-center justify-center gap-2 border border-neutral-300 font-serif text-xs font-semibold uppercase tracking-wider text-neutral-900 transition hover:bg-neutral-100"
                    >
                      <Phone className="h-4 w-4" />
                      Call Now
                    </a>
                  </div>
                </>
              )}
            </div>
          </motion.aside>
        </div>
      </motion.div>
    </section>
  );
}
