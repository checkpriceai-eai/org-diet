"use client";

import Link from "next/link";
import { A11y, Autoplay, EffectFade, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  {
    eyebrow: "Eat with intention",
    title: "Better choices begin with better knowledge.",
    description:
      "Clear, evidence-informed nutrition education for a healthier relationship with food.",
    href: "/learn",
    action: "Explore learning",
    image:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=2400&q=88",
    position: "center 52%",
  },
  {
    eyebrow: "Natural food, practical living",
    title: "Small daily habits shape a healthier life.",
    description:
      "Discover thoughtful guidance for balanced meals, natural ingredients, and everyday wellbeing.",
    href: "/learn",
    action: "Start learning",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=2400&q=88",
    position: "center 48%",
  },
  {
    eyebrow: "Health meets community",
    title: "Learn well. Live well. Grow together.",
    description:
      "Join a wellness ecosystem that makes healthy-living education accessible and rewarding.",
    href: "/orgdiet-token",
    action: "Discover ORGDIET",
    image:
      "https://images.unsplash.com/photo-1761839257946-4616bcfafec7?auto=format&fit=crop&w=2400&q=88",
    position: "center 50%",
  },
];

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
      <path
        d="M5 15 15 5m0 0H7m8 0v8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroSlider() {
  return (
    <section aria-label="Organic Diet introduction" className="relative bg-primary-dark">
      <Swiper
        modules={[A11y, Autoplay, EffectFade, Keyboard]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        loop
        keyboard={{ enabled: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        a11y={{ enabled: true }}
        className="h-[29rem] sm:h-[clamp(31rem,60svh,40rem)]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <article className="relative flex h-full items-end overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 scale-[1.01] bg-cover bg-center transition-transform duration-[7000ms] ease-out [.swiper-slide-active_&]:scale-105"
                style={{
                  backgroundImage: `url(${slide.image})`,
                  backgroundPosition: slide.position,
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,29,22,0.88)_0%,rgba(8,29,22,0.65)_42%,rgba(8,29,22,0.15)_76%),linear-gradient(0deg,rgba(8,29,22,0.68)_0%,transparent_55%)]"
              />

              <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 sm:pb-32 lg:px-12 lg:pb-28">
                <div className="max-w-3xl text-white">
                  <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-white/80">
                    <span className="h-px w-9 bg-accent" />
                    {slide.eyebrow}
                  </p>
                  <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl xl:text-[4.5rem]">
                    {slide.title}
                  </h1>
                  <p className="mt-6 max-w-xl text-base leading-7 text-white/78 sm:text-lg sm:leading-8">
                    {slide.description}
                  </p>
                  <Link
                    href={slide.href}
                    className="mt-8 inline-flex h-12 items-center justify-center gap-3 rounded-full bg-white px-6 text-sm font-medium text-primary-dark transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {slide.action}
                    <ArrowUpRight />
                  </Link>
                </div>
              </div>

            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
