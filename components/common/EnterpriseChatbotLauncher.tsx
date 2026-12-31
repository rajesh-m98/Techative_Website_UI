"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LazyEnterpriseChatbot = dynamic(() => import("./EnterpriseChatbot"), {
  ssr: false,
});

export default function EnterpriseChatbotLauncher() {
  const [loaded, setLoaded] = useState(false);
  const [openOnMount, setOpenOnMount] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 4500);
    return () => window.clearTimeout(timer);
  }, []);

  if (loaded) {
    return <LazyEnterpriseChatbot defaultOpen={openOnMount} />;
  }

  return (
    <div className="fixed bottom-3 right-2.5 sm:bottom-7 sm:right-6 z-40 flex flex-col items-end">
      <button
        type="button"
        aria-label="Open Techative Assistant"
        onMouseEnter={() => setLoaded(true)}
        onFocus={() => setLoaded(true)}
        onClick={() => {
          setOpenOnMount(true);
          setLoaded(true);
        }}
        className="group relative inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#0F172A] via-brand-cobalt to-brand-cyan text-white p-2.5 sm:p-3.5 shadow-[0_14px_32px_-6px_rgba(29,78,216,0.48)] hover:shadow-[0_18px_38px_-6px_rgba(29,78,216,0.65)] hover:-translate-y-0.5 transition-all duration-200"
      >
        <span className="relative flex items-center justify-center">
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0F172A]" />
        </span>
      </button>
    </div>
  );
}
