"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

function MobileAccordion({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between hover:text-blue-400 transition"
      >
        {title}
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="mt-3 ml-4 flex flex-col gap-3 text-white/80">
          {children}
        </div>
      )}
    </div>
  );
}

export default function MobileMenu() {
  return (
    <div className="mt-10 flex flex-col gap-6 text-sm">
      <Link href="/">Home</Link>
      <Link href="/about">About Techative</Link>
      <Link href="/#clients" className="hover:text-blue-400 transition">
        Clients
      </Link>

      <MobileAccordion title="Industries">
        <Link href="/industries/retail-erp">Retail Solution</Link>
        <Link href="/industries/manufacturing-erp">Manufacturing Solution</Link>
        <Link href="/industries/apparel-erp">Apparel Solution</Link>
      </MobileAccordion>

      <Link href="/insights/blog">Blogs</Link>
      <Link href="/insights/case-studies">Case Studies</Link>

      <Link href="/careers">Careers</Link>

      <a
        href="http://support.techative.in:1762"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 text-center px-4 py-2 rounded-full border border-blue-400/50 text-blue-300 hover:bg-blue-600/20 transition font-medium"
      >
        Support
      </a>

      <Link
        href="/contact"
        className="text-center px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 transition font-medium"
      >
        Contact Us
      </Link>
    </div>
  );
}
