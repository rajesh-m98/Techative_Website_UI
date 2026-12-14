"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { BlogItem } from "@/services/models/blog.models";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import { getBlogById } from "@/services/blog.service";

export default function BlogDetailPage() {
  const headerWrapperRef = useRef<HTMLDivElement>(null);
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();

  const [blog, setBlog] = useState<BlogItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const res = await getBlogById(id);

      if (res?.data?.status) {
        setBlog(res.data.data);
      } else {
        toast({
          title: "Blog not found",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error(err);
      toast({
        title: "Failed to load blog",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex flex-col bg-white">
        <Header headerWrapperRef={headerWrapperRef} />
        <div className="bg-navy-cobalt-mesh pt-24 pb-8 px-4 sm:px-6" />
        <section className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8">
          <div className="h-64 sm:h-96 rounded-2xl border border-blue-100 bg-slate-50 animate-pulse" />
        </section>
        <Footer />
      </main>
    );
  }

  if (!blog) {
    return (
      <main className="min-h-screen flex flex-col bg-white">
        <Header headerWrapperRef={headerWrapperRef} />
        <section className="flex-1 flex flex-col items-center justify-center px-4 pt-24 pb-12 text-center">
          <p className="text-lg font-bold text-slate-900 mb-3">
            Blog article not found
          </p>
          <Link
            href="/insights/blog"
            className="inline-flex items-center gap-2 rounded-full bg-brand-cobalt px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all blogs
          </Link>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Header headerWrapperRef={headerWrapperRef} />

      {/* COMPACT DARK HEADER BANNER */}
      <section className="bg-navy-cobalt-mesh text-white border-b border-sky-400/20 pt-20 pb-5 sm:pt-28 sm:pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link
            href="/insights/blog"
            className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-white font-semibold text-xs sm:text-sm mb-3 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to blogs
          </Link>

          <div className="flex items-center gap-2 text-xs text-sky-200 font-semibold mb-2">
            <Calendar className="w-3.5 h-3.5 text-cyan-300" />
            {format(new Date(blog.created_at), "MMMM d, yyyy")}
          </div>

          <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug">
            {blog.heading}
          </h1>
        </div>
      </section>

      <section className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8">
        <Card className="overflow-hidden border-blue-200/80 shadow-sm">
          <div className="relative w-full h-[190px] sm:h-[380px] bg-slate-100">
            <Image
              src={blog.images?.[0] || "/images/HeroBg.jpg"}
              alt={blog.heading}
              fill
              className="object-cover"
              priority
            />
          </div>

          <CardContent className="p-4 sm:p-8">
            <div className="prose max-w-none text-slate-700 text-sm sm:text-base">
              <div className="flex flex-col gap-5 sm:gap-7">
                {blog.description?.map((block, index) => (
                  <div key={index} className="flex flex-col gap-2.5 sm:gap-3.5">
                    {block.split("\n").map((line, i) => {
                      if (!line.trim()) return null;

                      if (line === line.toUpperCase() || line.endsWith(":")) {
                        return (
                          <h3
                            key={i}
                            className="text-base sm:text-lg font-semibold text-slate-900 mt-2 sm:mt-4"
                          >
                            {line.replace(":", "")}
                          </h3>
                        );
                      }

                      if (line.includes(": ")) {
                        return (
                          <p
                            key={i}
                            className="pl-3.5 border-l-2 border-brand-cobalt leading-relaxed"
                          >
                            {line}
                          </p>
                        );
                      }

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

        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 pb-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-cobalt to-brand-cyan px-6 py-2.5 text-sm text-white font-semibold hover:from-brand-cobalt-dark hover:to-sky-600 shadow-md btn-hover-lift"
          >
            Get a Free Demo
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/insights/blog"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm text-slate-700 font-semibold hover:border-brand-cobalt hover:text-brand-cobalt transition"
          >
            All Blogs
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
