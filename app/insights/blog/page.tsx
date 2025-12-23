"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Code,
  Database,
  FileText,
  Mail,
  Menu,
  Newspaper,
  Phone,
  Settings,
  Smartphone,
} from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { getAllBlogs } from "@/services/blog.service";
import { BlogItem } from "@/services/models/blog.models";
import { useRouter } from "next/navigation";
import TablePaginations from "@/components/common/TablePagination";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import localFont from "next/font/local";
import ScrollColorText from "@/components/animation/ScrollColorText";

const font = localFont({
  src: "../../fonts/PlusJakartaSans-Regular.ttf",
  display: "swap",
});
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

export default function BlogPageClient() {
  const { toast } = useToast();
  const router = useRouter();

  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [openMenu, setOpenMenu] = useState<
    "about" | "services" | "industries" | "insights" | null
  >(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(6);
  const [totalPage, setTotalPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const toggle = (menu: "about" | "services" | "industries" | "insights") =>
    setOpenMenu((prev) => (prev === menu ? null : menu));

  /* ================= FETCH BLOGS ================= */
  useEffect(() => {
    loadBlogs();
  }, [page, row]);

  const loadBlogs = async () => {
    try {
      setLoading(true);

      const res = await getAllBlogs({
        page: String(page),
        size: String(row),
      });

      if (res?.data?.status) {
        setBlogs(res.data.data.items);
        setTotalPage(res.data.data.pages);
        setTotalCount(res.data.data.total);
      } else {
        setBlogs([]);
      }
    } catch (err) {
      console.error(err);
      toast({
        title: "Failed to load blogs",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  let startPage = 1;
  let endPage = totalPage;

  if (totalPage > 5) {
    if (page <= 3) {
      startPage = 1;
      endPage = 5;
    } else if (page >= totalPage - 2) {
      startPage = totalPage - 4;
      endPage = totalPage;
    } else {
      startPage = page - 2;
      endPage = page + 2;
    }
  }

  /* ================= FILTER (NO INDUSTRY SUPPORT) ================= */
  const filteredBlogs = useMemo(() => blogs, [blogs]);
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        headerWrapperRef.current &&
        !headerWrapperRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null); // 🔥 CLOSE DROPDOWN
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  /* ================= RENDER ================= */
  return (
    <main className={`${font.className} min-h-screen bg-white`}>
      <header
        ref={headerWrapperRef}
        className="sticky top-0 z-50 bg-gradient-to-r from-[#0f172a] to-[#1e293b]"
      >
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between text-white">
          {/* LOGO */}
          <Link href="/">
            <Image
              src="/images/TechativeLogo.png"
              alt="Techative"
              width={140}
              height={40}
              priority
            />
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8 bg-white/10 backdrop-blur-md px-8 py-3 rounded-full text-sm">
            <Link href="/" className="hover:text-blue-400 transition">
              Home
            </Link>

            <Link href="/about" className="hover:text-blue-400 transition">
              About Techative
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
              CaseStudy
            </Link>

            <Link href="/careers" className="hover:text-blue-400 transition">
              Careers
            </Link>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center gap-3">
            {/* Desktop */}
            <a
              href="tel:+919788882076"
              className="hidden md:flex w-10 h-10 border border-white/20 rounded-full items-center justify-center hover:bg-white/10 transition"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href="mailto:info@techative.in"
              className="hidden md:flex w-10 h-10 border border-white/20 rounded-full items-center justify-center hover:bg-white/10 transition"
            >
              <Mail className="w-4 h-4" />
            </a>

            <Link
              href="/contact"
              className="hidden md:inline-block px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 transition text-sm"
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

        {/* DESKTOP DROPDOWNS */}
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
                    title="Retail ERP"
                    desc="POS & omnichannel systems"
                  />
                  <MenuCard
                    href="/industries/manufacturing-erp"
                    icon={Database}
                    title="Manufacturing ERP"
                    desc="Production & planning"
                  />
                  <MenuCard
                    href="/industries/apparel-erp"
                    icon={Smartphone}
                    title="Apparel ERP"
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

      {/* ===== HERO ===== */}
      <section className="bg-white text-black py-20 text-center">
        <ScrollColorText
          text="Insights & Stories"
          className="text-3xl lg:text-5xl font-bold mb-2"
          fromColor="#00000055"
          toColor="#2563eb"
        />{" "}
        <p className="text-slate-900 mt-3">Technology & ERP insights</p>
      </section>

      {/* ===== BLOG GRID ===== */}
      <section className="max-w-7xl mx-auto px-6 pb-20 pt-10">
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : filteredBlogs.length === 0 ? (
          <p className="text-center text-slate-500">No blogs found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <Card key={blog.id} className="hover:shadow-xl transition">
                {/* IMAGE */}
                <div className="relative h-56 w-full">
                  <Image
                    src={blog.images?.[0] || "/images/blog-placeholder.jpg"}
                    alt={blog.heading}
                    fill
                    className="object-cover"
                  />
                </div>

                <CardContent className="p-6">
                  {/* DATE */}
                  <div className="text-sm text-blue-600 font-semibold mb-2">
                    {format(new Date(blog.created_at), "MMM d, yyyy")}
                  </div>

                  {/* TITLE */}
                  <h2 className="text-lg font-semibold mb-2">{blog.heading}</h2>

                  {/* EXCERPT */}
                  <p className="text-sm text-slate-600 line-clamp-3 mb-4">
                    {blog.description?.[0] || ""}
                  </p>

                  {/* LINK */}
                  <Link
                    href={`/blog/${blog.id}`}
                    className="text-blue-600 font-semibold inline-flex items-center gap-2"
                  >
                    Read article
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <div className="mt-4">
        <TablePaginations
          startPage={startPage}
          endPage={endPage}
          page={page}
          row={row}
          setPage={setPage}
          setRow={setRow}
          totalPage={totalPage}
          totalCount={totalCount}
        />
      </div>
      <footer>
        <div className="relative z-30">
          <div className="bg-blue-700 z-50  text-white mx-auto px-6 lg:px-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 py-12 border-b border-white/20">
            <div className="flex flex-col gap-6 col-span-2">
              <Image
                src="/images/TechativeLogo.png"
                alt="logo"
                width={270}
                height={48}
              />
              <p className="text-sm text-white">
                We specialize in delivering comprehensive, customized SAP B1
                services that streamline operations, enhance efficiency, and
                drive growth.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <div>
                <h3 className="font-semibold text-lg mb-4 text-white">
                  Industry
                </h3>
                <ul className="flex flex-col gap-3 text-sm">
                  <li
                    onClick={() => router.push("/industries/retail-erp")}
                    className="hover:text-gray-300 cursor-pointer"
                  >
                    Retail
                  </li>
                  <li
                    onClick={() => router.push("/industries/apparel-erp")}
                    className="hover:text-gray-300 cursor-pointer"
                  >
                    Apparel
                  </li>
                  <li
                    onClick={() => router.push("/industries/manufacturing-erp")}
                    className="hover:text-gray-300 cursor-pointer"
                  >
                    Manufacturing
                  </li>
                  <li
                    onClick={() => router.push("/industries/automotive")}
                    className="hover:text-gray-300 cursor-pointer"
                  >
                    Automotive
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4 text-white">
                  Solutions
                </h3>
                <ul className="flex flex-col gap-3 text-sm">
                  <li
                    onClick={() => router.push("/solutions/sap-business-one")}
                    className="hover:text-gray-300 cursor-pointer"
                  >
                    SAP Business One
                  </li>
                  <li
                    onClick={() =>
                      router.push("/solutions/sap-business-one-hana")
                    }
                    className="hover:text-gray-300 cursor-pointer"
                  >
                    SAP Business One HANA
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col">
              <h3 className="font-semibold text-lg mb-4 text-white">
                Quick Links
              </h3>
              <ul className="flex flex-col gap-3 text-sm">
                <li
                  onClick={() => router.push("/about")}
                  className="hover:text-gray-300 cursor-pointer"
                >
                  About Us
                </li>
                <li
                  onClick={() => router.push("/contact")}
                  className="hover:text-gray-300 cursor-pointer"
                >
                  Contact Us
                </li>
                <li className="hover:text-gray-300 cursor-pointer">
                  Review Us
                </li>
              </ul>
            </div>

            <div className="flex flex-col col-span-2 lg:col-span-1">
              <h3 className="font-semibold text-lg mb-4 text-white">
                Contact Us
              </h3>
              <div className="flex flex-col gap-4 text-sm">
                <div className="flex items-start gap-3">
                  <Image
                    src="/icons/location.svg"
                    alt="location"
                    width={20}
                    height={20}
                  />
                  <span>
                    No: 4/608, V.O.C Street, Kottivakkam, Chennai-600041.
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Image
                    src="/icons/phone.svg"
                    alt="phone"
                    width={20}
                    height={20}
                  />
                  <span>+91 - 9788882076</span>
                </div>

                <div className="flex items-center gap-3">
                  <Image
                    src="/icons/mail.svg"
                    alt="mail"
                    width={20}
                    height={20}
                  />
                  <span>info@techative.in</span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full z-50 bg-blue-700 text-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-10 border-t border-white/20">
              <p className="text-sm">
                © Techative Solutions Private Limited 2025 All Rights Reserved
              </p>

              <div className="flex flex-row gap-5 text-sm">
                <span className="hover:text-gray-300 cursor-pointer">
                  Sitemap
                </span>
                <span className="hover:text-gray-300 cursor-pointer">
                  Privacy Policy
                </span>
              </div>

              <div className="flex flex-row gap-2">
                <a
                  href="https://www.facebook.com/techativesolutionspvtltd/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    alt="Facebook"
                    src="/icons/fb.svg"
                    height={24}
                    width={24}
                    className="cursor-pointer"
                  />
                </a>
                <a
                  href="https://www.instagram.com/TechativeSolutionsPvtLtd/#"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    alt="Instagram"
                    src="/icons/insta.svg"
                    height={24}
                    width={24}
                    className="cursor-pointer"
                  />
                </a>
                <a
                  href="https://www.linkedin.com/company/techativesolutionspvtltd/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    alt="LinkedIn"
                    src="/icons/linkedin.svg"
                    height={24}
                    width={24}
                    className="cursor-pointer"
                  />
                </a>
                <a
                  href="https://www.youtube.com/@TechativeSolutionsPvtLtd"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    alt="YouTube"
                    src="/icons/yt.svg"
                    height={24}
                    width={24}
                    className="cursor-pointer"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="sticky bottom-0  bg-white -z-10">
            <div className="bg-white h-60 md:h-72 flex items-end justify-center relative overflow-hidden ">
              <h1
                className="pointer-events-none select-none absolute left-1/2 transform -translate-x-1/2  text-[4rem] md:text-[10rem] lg:text-[12rem] font-bold tracking-wider text-blue-700 whitespace-nowrap uppercase"
                aria-hidden
              >
                Techative
              </h1>

              <p className="z-10  text-sm text-blue-600/60 mb-4 text-center w-full">
                © 2025 Techative.INC.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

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
function MobileMenu() {
  return (
    <div className="mt-10 flex flex-col gap-6 text-sm">
      <Link href="/">Home</Link>
      <Link href="/about">About Techative</Link>

      <MobileAccordion title="Industries">
        <Link href="/industries/retail-erp">Retail ERP</Link>
        <Link href="/industries/manufacturing-erp">Manufacturing ERP</Link>
        <Link href="/industries/apparel-erp">Apparel ERP</Link>
      </MobileAccordion>

      <MobileAccordion title="Insights">
        <Link href="/insights/blog">Blogs</Link>
        <Link href="/insights/case-studies">Case Studies</Link>
      </MobileAccordion>

      <Link href="/careers">Careers</Link>

      <Link
        href="/contact"
        className="mt-4 text-center px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 transition"
      >
        Contact Us
      </Link>
    </div>
  );
}
