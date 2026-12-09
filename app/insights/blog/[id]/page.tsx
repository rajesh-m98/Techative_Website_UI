"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import { ArrowLeft, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { BlogItem } from "@/services/models/blog.models";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import { getBlogById } from "@/services/blog.service";

export default function BlogDetailPage() {
  const headerWrapperRef = useRef<HTMLDivElement>(null);
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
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
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Blog not found
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Header headerWrapperRef={headerWrapperRef} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-10">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-brand-cobalt font-semibold text-sm mb-5 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to blogs
        </button>

        <Card className="overflow-hidden">
          <div className="relative w-full h-[420px]">
            <Image
              src={blog.images?.[0] || "/images/blog-placeholder.jpg"}
              alt={blog.heading}
              fill
              className="object-cover"
              priority
            />
          </div>

          <CardContent className="p-8">
            <div className="flex items-center gap-2 text-sm text-blue-600 font-semibold mb-4">
              <Calendar className="w-4 h-4" />
              {format(new Date(blog.created_at), "MMMM d, yyyy")}
            </div>

            <h1 className="text-3xl font-bold mb-6">{blog.heading}</h1>

            <div className="prose max-w-none text-slate-700">
              <div className="flex flex-col gap-8">
                {blog.description?.map((block, index) => (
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

                      // LIST / HIGHLIGHT LINES
                      if (line.includes(": ")) {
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
      <div className="flex justify-center pb-12">
        <button
          onClick={() => {
            router.push("/contact");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex items-center justify-center rounded-full bg-brand-cobalt px-7 py-3 text-sm text-white font-semibold hover:bg-brand-cobalt-dark btn-hover-lift"
        >
          Get a Free Demo
        </button>
      </div>

      <Footer />
    </main>
  );
}
