"use client";

import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Database,
  Store,
  Factory,
  Shirt,
  Newspaper,
  FileText,
  Brain,
  Smartphone,
  Cloud,
  Bot,
  Briefcase,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import MobileMenu from "./mobile-menu";
import { trackEvent } from "@/lib/analytics";

function MenuCard({
  href,
  icon: Icon,
  title,
  desc,
  onSelect,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  onSelect: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onSelect}
      className="group flex items-start gap-3.5 p-3.5 rounded-xl border border-slate-200 bg-white hover:border-brand-cobalt/40 hover:bg-brand-tint/60 hover:shadow-sm transition-all"
    >
      <div className="w-10 h-10 shrink-0 rounded-lg bg-brand-tint border border-blue-100 flex items-center justify-center group-hover:bg-brand-cobalt group-hover:border-brand-cobalt transition-colors">
        <Icon className="w-5 h-5 text-brand-cobalt group-hover:text-white transition-colors" />
      </div>
      <div>
        <h4 className="text-sm font-semibold text-slate-900 group-hover:text-brand-cobalt transition-colors">
          {title}
        </h4>
        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
      </div>
    </Link>
  );
}

type HeaderProps = {
  headerWrapperRef?: React.RefObject<HTMLDivElement>;
};

type DropdownKey = "industries" | "services" | "insights" | null;

export default function Header({ headerWrapperRef }: HeaderProps) {
  const internalRef = useRef<HTMLDivElement>(null);
  const wrapperRef = headerWrapperRef ?? internalRef;
  const pathname = usePathname();

  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggle = (menu: Exclude<DropdownKey, null>) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [wrapperRef]);

  return (
    <header
      ref={wrapperRef}
      className="fixed top-0 left-0 right-0 z-50 w-full bg-gradient-to-r from-[#0F172A] via-[#152447] to-[#1D3B7A] backdrop-blur-md border-b border-brand-cyan/35 shadow-[0_6px_24px_rgba(15,23,42,0.28)]"
    >
      <nav className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 h-[72px] flex items-center justify-between gap-3 text-white">
        {/* LOGO */}
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none"
          aria-label="Techative Home"
        >
          <Image
            src="/images/TechativeLogo.png"
            alt="Techative Solutions"
            width={144}
            height={34}
            priority
            className="h-6 sm:h-7 xl:h-8 w-auto object-contain"
          />
        </Link>

        {/* DESKTOP NAV (>= 1024px) */}
        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-white/10 backdrop-blur-sm border border-white/15 px-2 py-1.5 rounded-full text-[13px] xl:text-sm font-medium text-slate-200 shrink-0">
          <Link
            href="/"
            className={`px-2.5 xl:px-3 py-1.5 rounded-full transition whitespace-nowrap ${pathname === "/"
                ? "bg-white text-brand-cobalt shadow-sm font-semibold"
                : "hover:text-white hover:bg-white/15"
              }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={`px-2.5 xl:px-3 py-1.5 rounded-full transition whitespace-nowrap ${pathname === "/about"
                ? "bg-white text-brand-cobalt shadow-sm font-semibold"
                : "hover:text-white hover:bg-white/15"
              }`}
          >
            About
          </Link>

          <button
            type="button"
            onClick={() => toggle("industries")}
            aria-expanded={openMenu === "industries"}
            className={`px-2.5 xl:px-3 py-1.5 rounded-full transition inline-flex items-center gap-1 whitespace-nowrap ${openMenu === "industries" || pathname?.startsWith("/industries")
                ? "bg-white text-brand-cobalt shadow-sm font-semibold"
                : "hover:text-white hover:bg-white/15"
              }`}
          >
            Industries
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${openMenu === "industries" ? "rotate-180" : ""
                }`}
            />
          </button>

          <button
            type="button"
            onClick={() => toggle("services")}
            aria-expanded={openMenu === "services"}
            className={`px-2.5 xl:px-3 py-1.5 rounded-full transition inline-flex items-center gap-1 whitespace-nowrap ${openMenu === "services" || pathname?.startsWith("/services")
                ? "bg-white text-brand-cobalt shadow-sm font-semibold"
                : "hover:text-white hover:bg-white/15"
              }`}
          >
            Services
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${openMenu === "services" ? "rotate-180" : ""
                }`}
            />
          </button>

          <Link
            href="/#clients"
            className="px-2.5 xl:px-3 py-1.5 rounded-full hover:text-white hover:bg-white/15 transition whitespace-nowrap"
          >
            Clients
          </Link>

          <button
            type="button"
            onClick={() => toggle("insights")}
            aria-expanded={openMenu === "insights"}
            className={`px-2.5 xl:px-3 py-1.5 rounded-full transition inline-flex items-center gap-1 whitespace-nowrap ${openMenu === "insights" || pathname?.startsWith("/insights")
                ? "bg-white text-brand-cobalt shadow-sm font-semibold"
                : "hover:text-white hover:bg-white/15"
              }`}
          >
            Insights
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${openMenu === "insights" ? "rotate-180" : ""
                }`}
            />
          </button>

          <Link
            href="/careers"
            className={`px-2.5 xl:px-3 py-1.5 rounded-full transition whitespace-nowrap ${pathname === "/careers"
                ? "bg-white text-brand-cobalt shadow-sm font-semibold"
                : "hover:text-white hover:bg-white/15"
              }`}
          >
            Careers
          </Link>
        </div>

        {/* ACTIONS + MOBILE TRIGGER */}
        <div className="flex items-center gap-2 shrink-0">


          <a
            href="http://support.techative.in:1762"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("cta_click", {
                cta_name: "Support",
                location: "navbar",
              })
            }
            className="hidden sm:inline-flex items-center justify-center px-3.5 xl:px-4 py-2 rounded-full border border-sky-400/50 bg-white/10 text-sky-100 hover:bg-sky-400/20 hover:text-white transition text-xs xl:text-sm font-medium whitespace-nowrap"
          >
            Support
          </a>

          <Link
            href="/contact"
            onClick={() =>
              trackEvent("cta_click", {
                cta_name: "Contact Us",
                location: "navbar",
              })
            }
            className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2 rounded-full bg-gradient-to-r from-brand-cobalt to-brand-cyan hover:from-brand-cobalt-dark hover:to-sky-600 text-white shadow-sm btn-hover-lift text-xs xl:text-sm font-semibold whitespace-nowrap"
          >
            Contact Us
          </Link>

          {/* MOBILE & TABLET DRAWER (< 1024px) */}
          <div className="lg:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="p-2 rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 transition"
                >
                  {mobileOpen ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="bg-white text-slate-900 w-[300px] sm:w-[340px] border-l border-slate-200 p-0 overflow-y-auto"
              >
                <MobileMenu onNavigate={() => setMobileOpen(false)} />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* DESKTOP MEGA DROPDOWN */}
      {openMenu && (
        <div
          className="hidden lg:block absolute left-0 top-full w-full bg-white/95 backdrop-blur-lg border-b border-slate-200 shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6">
            {openMenu === "industries" && (
              <div className="grid grid-cols-3 gap-4">
                <MenuCard
                  href="/industries/retail-erp"
                  icon={Store}
                  title="Retail ERP Solution"
                  desc="Online & Hybrid POS, omnichannel promotions, and store operations"
                  onSelect={() => setOpenMenu(null)}
                />
                <MenuCard
                  href="/industries/manufacturing-erp"
                  icon={Factory}
                  title="Manufacturing ERP Solution"
                  desc="MRP, shop-floor planning, quality control, and traceability"
                  onSelect={() => setOpenMenu(null)}
                />
                <MenuCard
                  href="/industries/apparel-erp"
                  icon={Shirt}
                  title="Apparel ERP Solution"
                  desc="PLM, style/size matrix, job work, and garment lifecycle"
                  onSelect={() => setOpenMenu(null)}
                />
              </div>
            )}

            {openMenu === "services" && (
              <div className="grid grid-cols-3 gap-4">
                <MenuCard
                  href="/services/sap-b1"
                  icon={Database}
                  title="SAP Business One"
                  desc="End-to-end SAP B1 & HANA implementation and support"
                  onSelect={() => setOpenMenu(null)}
                />
                <MenuCard
                  href="/services/ai-development"
                  icon={Brain}
                  title="AI Development"
                  desc="Intelligent automation, forecasting, and enterprise AI workflows"
                  onSelect={() => setOpenMenu(null)}
                />
                <MenuCard
                  href="/services/mobile-app"
                  icon={Smartphone}
                  title="Mobile App Development"
                  desc="Salesperson, warehouse, and field-force apps integrated with ERP"
                  onSelect={() => setOpenMenu(null)}
                />
                <MenuCard
                  href="/services/cloud-platforms"
                  icon={Cloud}
                  title="Cloud Platforms"
                  desc="AWS, Azure & Google Cloud hosting, migration, and DevOps"
                  onSelect={() => setOpenMenu(null)}
                />
                <MenuCard
                  href="/services/chatbot-development"
                  icon={Bot}
                  title="Chatbot Development"
                  desc="WhatsApp & web conversational assistants for support and sales"
                  onSelect={() => setOpenMenu(null)}
                />
                <MenuCard
                  href="/services/programme-mgmt"
                  icon={Briefcase}
                  title="Programme Management"
                  desc="Enterprise rollout governance, audit, and change management"
                  onSelect={() => setOpenMenu(null)}
                />
              </div>
            )}

            {openMenu === "insights" && (
              <div className="grid grid-cols-3 gap-4">
                <MenuCard
                  href="/insights/blog"
                  icon={Newspaper}
                  title="Blogs & Articles"
                  desc="ERP trends, SAP B1 tips, and digital transformation guides"
                  onSelect={() => setOpenMenu(null)}
                />
                <MenuCard
                  href="/insights/case-studies"
                  icon={FileText}
                  title="Case Studies"
                  desc="Real client outcomes across retail, manufacturing & apparel"
                  onSelect={() => setOpenMenu(null)}
                />
                <MenuCard
                  href="/#testimonials"
                  icon={FileText}
                  title="Client Testimonials"
                  desc="Hear from enterprise leaders running on Techative ERP"
                  onSelect={() => setOpenMenu(null)}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
