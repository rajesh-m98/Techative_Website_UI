"use client";

import { trackEvent } from "@/lib/analytics";

const WHATSAPP_NUMBER = "919788882076";

const DEFAULT_WHATSAPP_MESSAGE = `Hello Techative Solutions Team,
I visited techative.in and would like to connect regarding your SAP Business One / ERP solutions.

Name: 
Company: 
Requirement: `;

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  DEFAULT_WHATSAPP_MESSAGE,
)}`;

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Techative on WhatsApp"
      onClick={() =>
        trackEvent("cta_click", {
          cta_name: "WhatsApp",
          location: "floating_left",
        })
      }
      className="wa group fixed bottom-3 left-2.5 sm:bottom-7 sm:left-6 z-40 inline-flex items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white p-2.5 sm:p-3.5 shadow-[0_12px_28px_-6px_rgba(37,211,102,0.55)] hover:shadow-[0_16px_34px_-6px_rgba(37,211,102,0.7)] hover:-translate-y-0.5 transition-all duration-200"
    >
      <span className="relative flex items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 opacity-60 animate-ping" />
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative w-4 h-4 sm:w-6 sm:h-6 shrink-0"
          aria-hidden="true"
        >
          <path d="M16.004 3C8.832 3 3 8.832 3 16.004c0 2.29.599 4.525 1.737 6.494L3.02 29l6.678-1.751A12.94 12.94 0 0 0 16.004 29C23.175 29 29 23.175 29 16.004 29 8.832 23.175 3 16.004 3Zm0 23.62c-1.99 0-3.938-.535-5.635-1.547l-.404-.24-3.963 1.039 1.058-3.864-.263-.419a10.56 10.56 0 0 1-1.622-5.585c0-5.862 4.769-10.63 10.631-10.63 5.862 0 10.63 4.768 10.63 10.63 0 5.862-4.768 10.616-10.632 10.616Zm5.83-7.959c-.32-.16-1.89-.933-2.183-1.04-.293-.106-.506-.16-.72.16-.213.32-.826 1.04-1.013 1.253-.186.213-.373.24-.693.08-.32-.16-1.35-.498-2.572-1.588-.951-.848-1.593-1.896-1.78-2.216-.186-.32-.02-.493.14-.652.144-.144.32-.373.48-.56.16-.186.213-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55h-.613c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.666 0 1.573 1.147 3.093 1.307 3.306.16.213 2.256 3.445 5.465 4.83.763.33 1.359.527 1.823.675.766.244 1.464.21 2.015.127.615-.092 1.89-.773 2.156-1.52.267-.746.267-1.386.187-1.52-.08-.133-.293-.213-.613-.373Z" />
        </svg>
      </span>
      {/* <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
        WhatsApp Us
      </span> */}
    </a>
  );
}
