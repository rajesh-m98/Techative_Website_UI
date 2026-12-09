"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { assets } from "@/app/assets";

export type ClientLogo = {
  label: string;
  src: string;
};

export const clientLogos: ClientLogo[] = [
  { label: "Sathya Agencies", src: assets?.images?.sathya },
  { label: "Pai International", src: assets?.images?.pai },
  { label: "Nandilath G Mart", src: assets?.images?.nandilath },
  { label: "Digi1", src: assets?.images?.digi1 },
  { label: "Naidu Hall", src: assets?.images?.naiduhall },
  { label: "Kitser", src: assets?.images?.kitser },
  { label: "Malabar Group", src: assets?.images?.malabar },
  { label: "Kothari Group", src: assets?.images?.kothari },
  { label: "Valli Steels", src: assets?.images?.valli },
  { label: "A1 Steels", src: assets?.images?.a1 },
  { label: "Angelform", src: assets?.images?.angel },
  { label: "KREA", src: assets?.images?.krea },
  { label: "IFMR", src: assets?.images?.imrf },
  { label: "Maharashtra Electronics", src: assets?.images?.mec },
  { label: "Giri Tradings", src: assets?.images?.giri },
  { label: "National Radio Electronics", src: assets?.images?.nre },
  { label: "Kwality Coil Products", src: assets?.images?.kcpl },
  { label: "VSL Constructions", src: assets?.images?.vslIndia },
  { label: "Within", src: assets?.images?.within },
];

function LogoPill({ logo, index }: { logo: ClientLogo; index: number }) {
  const isExternal = /^https?:\/\//.test(logo.src);

  return (
    <div
      style={{ animationDelay: `${(index % 5) * -0.7}s` }}
      className="animate-wave group-hover/row:[animation-play-state:paused] shrink-0 transition-all duration-300 group-hover/track:opacity-50 group-hover/track:scale-[0.96] hover:!opacity-100 hover:!scale-110 hover:!-translate-y-1.5 hover:z-20"
    >
      <div className="logo-pill-shimmer flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-blue-200/90 shadow-[0_6px_16px_-4px_rgba(15,23,42,0.10),0_3px_8px_-2px_rgba(29,78,216,0.14)] hover:border-brand-cobalt hover:shadow-[0_14px_28px_-6px_rgba(29,78,216,0.28),0_4px_12px_-2px_rgba(14,165,233,0.18)] transition-all duration-300">
        <div className="relative w-12 h-8 shrink-0">
          <Image
            src={logo.src}
            alt={logo.label}
            fill
            sizes="48px"
            className="object-contain"
            unoptimized={isExternal}
          />
        </div>
        <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
          {logo.label}
        </span>
      </div>
    </div>
  );
}

export default function LogoMarquee() {
  const topRow = clientLogos.slice(0, 10);
  const bottomRow = clientLogos.slice(10);
  const prefersReducedMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 260,
  });
  const topDrift = useTransform(smoothVelocity, [-1500, 1500], [-20, 20]);
  const bottomDrift = useTransform(smoothVelocity, [-1500, 1500], [20, -20]);

  return (
    <section
      id="clients"
      className="scroll-mt-20 py-9 sm:py-11 bg-blue-band border-b border-blue-200/80 overflow-x-clip"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 mb-4 text-center">
        <p className="text-xs sm:text-sm font-semibold text-slate-600">
          Delivering{" "}
          <span className="text-brand-cobalt font-bold">
            Visibility, Productivity &amp; Profitability
          </span>{" "}
          for industry leaders across India
        </p>
      </div>

      {/* 3D PERSPECTIVE & EDGE-FADED STAGE */}
      <div
        className="marquee-edge-fade space-y-1"
        style={{ perspective: 1200 }}
      >
        {/* ROW 1 — SLIGHT COUNTER-TILT + SCROLL VELOCITY GLIDE */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: topDrift }}
          className="relative flex overflow-x-hidden py-3.5 group/row -rotate-[0.55deg]"
        >
          <div className="group/track flex gap-4 sm:gap-5 animate-marquee group-hover/row:[animation-play-state:paused] w-max will-change-transform">
            {[...topRow, ...topRow].map((logo, idx) => (
              <LogoPill key={`r1-${idx}`} logo={logo} index={idx} />
            ))}
          </div>
        </motion.div>

        {/* ROW 2 — OPPOSITE TILT + COUNTER SCROLL VELOCITY GLIDE */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: bottomDrift }}
          className="relative flex overflow-x-hidden py-3.5 group/row rotate-[0.55deg]"
        >
          <div className="group/track flex gap-4 sm:gap-5 animate-marquee-reverse group-hover/row:[animation-play-state:paused] w-max will-change-transform">
            {[...bottomRow, ...bottomRow].map((logo, idx) => (
              <LogoPill key={`r2-${idx}`} logo={logo} index={idx} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
