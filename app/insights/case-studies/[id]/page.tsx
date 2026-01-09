"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import { ArrowLeft, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/common/header";
import { getCasestudyById } from "@/services/casestudy.service";
import { CaseStudyItem } from "@/services/models/casestudy.models";

export default function CaseStudyDetailPage() {
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [caseStudy, setCaseStudy] = useState<CaseStudyItem | null>(null);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH CASE STUDY ================= */
  useEffect(() => {
    if (id) fetchCaseStudy();
  }, [id]);

  const fetchCaseStudy = async () => {
    try {
      setLoading(true);
      const res = await getCasestudyById(id);

      if (res?.data?.status) {
        setCaseStudy(res.data.data);
      } else {
        setCaseStudy(null);
      }
    } catch (err) {
      console.error("Failed to load case study", err);
      setCaseStudy(null);
    } finally {
      setLoading(false);
    }
  };

  /* ================= STATES ================= */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Case study not found
      </div>
    );
  }

  /* ================= RENDER ================= */
  return (
    <main className="min-h-screen bg-white">
      <Header headerWrapperRef={headerWrapperRef} />

      <section className="max-w-4xl mx-auto px-6 py-12">
        {/* BACK */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-blue-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to case studies
        </button>

        <Card className="overflow-hidden">
          {/* IMAGE */}
          <div className="relative w-full h-[420px]">
            <Image
              src={caseStudy.images?.[0] || "/images/blog-placeholder.jpg"}
              alt={caseStudy.heading}
              fill
              className="object-cover"
              priority
            />
          </div>

          <CardContent className="p-8">
            {/* DATE */}
            <div className="flex items-center gap-2 text-sm text-blue-600 font-semibold mb-4">
              <Calendar className="w-4 h-4" />
              {format(new Date(caseStudy.created_at), "MMMM d, yyyy")}
            </div>

            {/* TITLE */}
            <h1 className="text-3xl font-bold mb-6">{caseStudy.heading}</h1>

            {/* SUBHEADINGS */}
            <div className="prose max-w-none text-slate-700">
              <div className="flex flex-col gap-8">
                {caseStudy.subheading?.map((block, index) => (
                  <div key={index} className="flex flex-col gap-4">
                    {block.split("\n").map((line, i) => {
                      if (!line.trim()) return null;

                      // SECTION HEADINGS
                      if (line === line.toUpperCase() || line.endsWith(":")) {
                        return (
                          <h3
                            key={i}
                            className="text-lg font-semibold text-slate-900 mt-4"
                          >
                            {line.replace(":", "")}
                          </h3>
                        );
                      }

                      // BULLET-LIKE LINES
                      if (line.startsWith("-") || line.includes(": ")) {
                        return (
                          <p
                            key={i}
                            className="pl-4 border-l-2 border-blue-600"
                          >
                            {line}
                          </p>
                        );
                      }

                      // NORMAL PARAGRAPH
                      return (
                        <p key={i} className="leading-relaxed">
                          {line}
                        </p>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
      <div className="flex justify-center">
        <button
          onClick={() => {
            router.push("/contact");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex mt-8 items-center justify-center rounded-lg bg-blue-600 px-8 py-4 text-white font-semibold
       hover:bg-blue-700 mb-8 transition-colors duration-200"
        >
          Get a Free Demo
        </button>
      </div>
      <footer>
        <div className="relative z-30">
          <div className="bg-blue-700 z-50 text-white mx-auto px-6 lg:px-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 py-12 border-b border-white/20">
            {/* BRAND */}
            <div className="flex flex-col gap-6 col-span-2">
              <Image
                src="/images/TechativeLogo.png"
                alt="logo"
                width={270}
                height={48}
              />
              <p className="text-sm text-white">
                We specialize in delivering end-to-end, customized SAP Business
                One solutions that streamline operations, improve efficiency,
                and enable sustainable business growth.
              </p>
            </div>

            {/* INDUSTRY */}
            <div className="flex flex-col gap-8">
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
              </ul>
            </div>

            {/* QUICK LINKS */}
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
              </ul>
            </div>

            {/* CONTACT */}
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
                    11/6, MKN Rd, Ramapuram, Thiruvalluvar Nagar, Alandur,
                    Chennai, Tamil Nadu 600016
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

          {/* BOTTOM BAR */}
          <div className="w-full z-50 bg-blue-700 text-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-10 border-t border-white/20">
              <p className="text-sm">
                © Techative Solutions Private Limited 2025 All Rights Reserved
              </p>

              {/* SOCIAL LINKS */}
              <div className="flex flex-row gap-4">
                <a
                  href="https://www.instagram.com/techativesolutions/"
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
              </div>
            </div>
          </div>

          {/* STICKY BRAND WATERMARK */}
          <div className="sticky bottom-0 bg-white -z-10">
            <div className="bg-white h-60 md:h-72 flex items-end justify-center relative overflow-hidden">
              <h1
                className="pointer-events-none select-none absolute left-1/2 top-6 md:top-1/2 transform -translate-x-1/2 md:-translate-y-1/2
                  text-[4rem] md:text-[10rem] lg:text-[12rem] font-bold tracking-wider text-blue-700 whitespace-nowrap uppercase"
                aria-hidden
              >
                Techative
              </h1>

              <p className="z-10 text-sm text-blue-600/60 mb-4 text-center w-full">
                © 2025 Techative.INC.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
