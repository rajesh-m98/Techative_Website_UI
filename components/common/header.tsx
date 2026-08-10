"use client";

import {
  Mail,
  Menu,
  Phone,
  FileText,
  Database,
  Smartphone,
  Newspaper,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import MobileMenu from "./mobile-menu";
import { useEffect, useState } from "react";

function MenuCard({
  href,
  icon: Icon,
  title,
  desc,
}: {
  href: string;
  icon: any;
  title: string;
  desc: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-start gap-4 p-4 rounded-lg border border-slate-200 hover:shadow-md transition"
    >
      <div className="w-12 h-12 rounded-md bg-blue-50 flex items-center justify-center">
        <Icon className="w-6 h-6 text-blue-600" />
      </div>
      <div>
        <h4 className="font-semibold text-slate-900">{title}</h4>
        <p className="text-sm text-slate-600 mt-1">{desc}</p>
      </div>
    </Link>
  );
}

type HeaderProps = {
  headerWrapperRef: React.RefObject<HTMLDivElement>;
};

export default function Header(props: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<
    "about" | "industries" | "insights" | null
  >(null);

  const toggle = (menu: "about" | "industries" | "insights") => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  //   const [isScrolled, setIsScrolled] = useState(false);

  //   useEffect(() => {
  //     const threshold = 20;
  //     const onScroll = () => {
  //       setIsScrolled(window.scrollY > threshold);
  //     };
  //     onScroll();
  //     window.addEventListener("scroll", onScroll, { passive: true });
  //     return () => window.removeEventListener("scroll", onScroll);
  //   }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        props.headerWrapperRef.current &&
        !props.headerWrapperRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null); // 🔥 CLOSE DROPDOWN
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      ref={props.headerWrapperRef}
      className="fixed top-0 z-50 bg-gradient-to-r from-[#0f172a] to-[#1e293b] w-screen"
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between text-white">
        <Link href="/">
          <Image
            src="/images/TechativeLogo.png"
            alt="Techative"
            width={140}
            height={40}
            priority
          />
        </Link>

        <div className="hidden lg:flex items-center gap-4 xl:gap-6 bg-white/10 backdrop-blur-md px-6 xl:px-8 py-2.5 rounded-full text-xs xl:text-sm font-medium whitespace-nowrap">
          <Link href="/" className="hover:text-blue-400 transition">
            Home
          </Link>

          <Link href="/about" className="hover:text-blue-400 transition">
            About Techative
          </Link>

          <Link href="/#clients" className="hover:text-blue-400 transition">
            Clients
          </Link>

          <Link
            href="/#testimonials"
            className="hover:text-blue-400 transition"
          >
            Testimonials
          </Link>

          <button
            onClick={() => toggle("industries")}
            className="hover:text-blue-400 transition flex items-center gap-1"
          >
            Industries <span className="text-xs">▾</span>
          </button>

          <Link
            href="/insights/blog"
            className="hover:text-blue-400 transition"
          >
            Blogs
          </Link>

          <Link
            href="/insights/case-studies"
            className="hover:text-blue-400 transition"
          >
            Case Studies
          </Link>

          <Link href="/careers" className="hover:text-blue-400 transition">
            Careers
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="http://support.techative.in:1762"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-full border border-blue-400/50 text-blue-300 hover:bg-blue-600/20 hover:text-white transition text-xs xl:text-sm font-medium whitespace-nowrap"
          >
            Support
          </a>

          <Link
            href="/contact"
            className="hidden md:inline-block px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 transition text-xs xl:text-sm font-medium whitespace-nowrap"
          >
            Contact us
          </Link>

          {/* MOBILE SLIDER */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button className="p-2 rounded-md hover:bg-blue-500/10 transition">
                  <Menu className="w-6 h-6 text-white" />
                </button>
              </SheetTrigger>

              <SheetContent
                side="left"
                className="bg-[#0f172a] text-white w-[280px]"
              >
                <MobileMenu />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {openMenu && (
        <div
          className="absolute left-0 top-full w-full bg-white border-t shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="max-w-7xl mx-auto px-6 py-8">
            {openMenu === "industries" && (
              <div className="grid md:grid-cols-3 gap-6">
                <MenuCard
                  href="/industries/retail-erp"
                  icon={FileText}
                  title="Retail Solution"
                  desc="POS & omnichannel systems"
                />
                <MenuCard
                  href="/industries/manufacturing-erp"
                  icon={Database}
                  title="Manufacturing Solution"
                  desc="Production & planning"
                />
                <MenuCard
                  href="/industries/apparel-erp"
                  icon={Smartphone}
                  title="Apparel Solution"
                  desc="PLM & garment lifecycle"
                />
              </div>
            )}

            {openMenu === "insights" && (
              <div className="grid md:grid-cols-2 gap-6">
                <MenuCard
                  href="/insights/blog"
                  icon={Newspaper}
                  title="Blogs"
                  desc="ERP trends & insights"
                />
                <MenuCard
                  href="/insights/case-studies"
                  icon={FileText}
                  title="Case Studies"
                  desc="Real-world ERP impact"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
