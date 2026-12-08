"use client";
import { withBasePath } from "@/lib/base-path";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  House,
  Images,
  Pause,
  Play,
} from "lucide-react";

const slides = [
  {
    src: "/varmeks-isi-pompasi/Heat_pump_advertisement_poster_20260927130430.jpg",
    alt: "Varmeks ısı pompası tanıtım görseli 1",
  },
  {
    src: "/varmeks-isi-pompasi/Heat_pump_promo_poster_20260927130440.jpg",
    alt: "Varmeks ısı pompası tanıtım görseli 2",
  },
  {
    src: "/varmeks-isi-pompasi/Heat_pump_advertisement_poster_20260927130032.jpg",
    alt: "Varmeks ısı pompası tanıtım görseli 3",
  },
  {
    src: "/varmeks-isi-pompasi/Heat_pump_advertisement_poster_20260927130047.jpg",
    alt: "Varmeks ısı pompası tanıtım görseli 4",
  },
  {
    src: "/varmeks-isi-pompasi/DUO_series_heat_pump_advertisement_20260927131452.jpg",
    alt: "Varmeks DUO serisi ısı pompası tanıtım görseli",
  },
];

const highlights = [
  { icon: House, label: "Ev & Villa" },
  { icon: BookOpen, label: "Ürün kataloğu" },
  { icon: Images, label: `${slides.length} tanıtım görseli` },
];

const controlClassName =
  "grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/20 bg-white/5 text-white transition-colors hover:border-red-400/50 hover:bg-red-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300";

export default function VarmeksPromoSidebar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const shouldPause = isPaused || isHovered || isFocused || !!prefersReducedMotion;

  useEffect(() => {
    if (shouldPause) return;

    const timer = window.setInterval(() => {
      setCurrentIndex((index) => (index + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [shouldPause]);

  const showPrevious = () => {
    setCurrentIndex((index) => (index - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setCurrentIndex((index) => (index + 1) % slides.length);
  };

  return (
    <section aria-labelledby="varmeks-promo-heading" className="bg-slate-50 py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl shadow-slate-900/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-red-950/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-red-600/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red-400/60 to-transparent"
          />

          <div className="relative grid items-center gap-6 p-4 sm:gap-8 sm:p-7 lg:grid-cols-2 lg:gap-10 lg:p-8">
            <div className="min-w-0">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-red-200">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-red-400" />
                VARMEKS ISI POMPASI
              </p>
              <h2
                id="varmeks-promo-heading"
                className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl"
              >
                Isı pompası serilerini{" "}
                <span className="text-red-300">inceleyin</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Varmeks tanıtım görsellerine göz atın, ev ve villa tipi modelleri
                karşılaştırmak için ürün kataloğuna geçin.
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {highlights.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>

              <Link
                href="/urunler?marka=Varmeks"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-950/30 transition-colors hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-300 sm:w-auto"
              >
                Varmeks ürünlerini incele
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <aside
              className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4"
              role="group"
              aria-roledescription="carousel"
              aria-label="Varmeks ısı pompası tanıtım görselleri"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onFocusCapture={() => setIsFocused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsFocused(false);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  showPrevious();
                } else if (event.key === "ArrowRight") {
                  event.preventDefault();
                  showNext();
                }
              }}
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">Tanıtım galerisi</p>
                  <p className="mt-1 text-xs tabular-nums text-slate-400" aria-hidden="true">
                    {String(currentIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Önceki görsel"
                    aria-controls="varmeks-promo-slide"
                    className={controlClassName}
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {!prefersReducedMotion && (
                    <button
                      type="button"
                      onClick={() => setIsPaused((paused) => !paused)}
                      aria-label={isPaused ? "Otomatik geçişi başlat" : "Otomatik geçişi duraklat"}
                      aria-pressed={isPaused}
                      aria-controls="varmeks-promo-slide"
                      className={controlClassName}
                    >
                      {isPaused ? (
                        <Play className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Pause className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Sonraki görsel"
                    aria-controls="varmeks-promo-slide"
                    className={controlClassName}
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-[minmax(0,1fr)_44px] gap-2 sm:grid-cols-[minmax(0,1fr)_56px] sm:gap-3">
                <div
                  id="varmeks-promo-slide"
                  className="relative h-[300px] overflow-hidden rounded-xl border border-white/10 bg-slate-900 sm:h-[340px]"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${currentIndex + 1} / ${slides.length}`}
                  aria-live={shouldPause ? "polite" : "off"}
                >
                  <Image
                    src={withBasePath(slides[currentIndex].src)}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(min-width: 1024px) 40vw, 75vw"
                    className="scale-110 object-cover opacity-20 blur-xl"
                    loading="lazy"
                  />
                  <AnimatePresence initial={false} mode="wait">
                    <motion.div
                      key={slides[currentIndex].src}
                      className="absolute inset-0"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                    >
                      <Image
                        src={withBasePath(slides[currentIndex].src)}
                        alt={slides[currentIndex].alt}
                        fill
                        sizes="(min-width: 1024px) 40vw, 75vw"
                        className="object-contain p-2 sm:p-3"
                        priority={currentIndex === 0}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div
                  className="grid h-[300px] min-w-0 grid-rows-5 gap-2 sm:h-[340px]"
                  role="group"
                  aria-label="Slayt seçimi"
                >
                  {slides.map((slide, index) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setCurrentIndex(index)}
                      aria-label={`${index + 1}. görseli göster`}
                      aria-current={currentIndex === index ? "true" : undefined}
                      aria-controls="varmeks-promo-slide"
                      className={`relative min-h-0 overflow-hidden rounded-lg border-2 bg-slate-900 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300 ${
                        currentIndex === index
                          ? "border-red-400"
                          : "border-white/10 hover:border-white/50"
                      }`}
                    >
                      <Image
                        src={withBasePath(slide.src)}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-contain p-0.5"
                        loading="lazy"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 right-0 rounded-tl bg-slate-950/80 px-1 text-[10px] font-semibold leading-4 text-white"
                      >
                        {index + 1}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
