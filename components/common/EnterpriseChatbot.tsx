"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { OFFICE_MAP_URL } from "@/components/landing/LandingData";
import { trackEvent } from "@/lib/analytics";
import { submitContactTeam } from "@/lib/submitContact";
import { WHATSAPP_URL } from "./WhatsAppFloat";

type ChatMessage = {
  id: string;
  sender: "bot" | "user";
  text: string;
  link?: { label: string; href: string };
  suggestConnect?: boolean;
  autoNavigate?: boolean;
  openConnectTab?: boolean;
};

function getBotReply(query: string): Omit<ChatMessage, "id" | "sender"> {
  const q = query.toLowerCase();

  if (
    q.includes("connect") ||
    q.includes("agent") ||
    q.includes("specialist") ||
    q.includes("human") ||
    q.includes("person") ||
    q.includes("leave message") ||
    q.includes("call back") ||
    q.includes("callback") ||
    q.includes("talk")
  ) {
    return {
      text: "Opening the Connect with Agent form tab so you can share your details right away, or call +91 97888 82076 directly.",
      suggestConnect: true,
      openConnectTab: true,
    };
  }

  if (
    q.includes("nexativ ai") ||
    q.includes("chatbot") ||
    q.includes("whatsapp")
  ) {
    return {
      text: "Opening our Nexativ AI page — Techative's role-scoped conversational copilot for SAP Business One over WhatsApp, Web, and Teams.",
      link: { label: "Open Nexativ AI", href: "/products/nexativ-ai" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (q.includes("nexativ app") || q.includes("mobile app") || q.includes("field app")) {
    return {
      text: "Opening our Nexativ App page — mobile warehouse scanning, field sales orders, proof of delivery, and SAP B1 approvals.",
      link: { label: "Open Nexativ App", href: "/products/nexativ-app" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (q.includes("nexativ pos") || (q.includes("nexativ") && q.includes("pos"))) {
    return {
      text: "Opening our Nexativ POS page — online & hybrid retail billing that writes directly into SAP Business One across 1000+ stores.",
      link: { label: "Open Nexativ POS", href: "/products/nexativ-pos" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (q.includes("nexativ") || q.includes("product")) {
    return {
      text: "Opening our Nexativ Product Suite page showcasing Nexativ POS, Nexativ AI, and Nexativ App built natively for SAP Business One.",
      link: { label: "Open Nexativ Products", href: "/products" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (
    q.includes("retail") ||
    q.includes("pos") ||
    q.includes("store") ||
    q.includes("billing") ||
    q.includes("rebate")
  ) {
    return {
      text: "Opening our Retail ERP page — powered by SAP Business One with Online/Hybrid POS, dynamic promotions, vendor rebate automation, and multi-store inventory sync across 1000+ retail stores.",
      link: { label: "Open Retail ERP", href: "/industries/retail-erp" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (
    q.includes("manufactur") ||
    q.includes("mrp") ||
    q.includes("plant") ||
    q.includes("bom") ||
    q.includes("production") ||
    q.includes("factory")
  ) {
    return {
      text: "Opening our Manufacturing ERP page — covering multi-level BOM, MRP, shopfloor planning, subcontracting, quality control, and plant maintenance on SAP B1.",
      link: {
        label: "Open Manufacturing ERP",
        href: "/industries/manufacturing-erp",
      },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (
    q.includes("apparel") ||
    q.includes("garment") ||
    q.includes("textile") ||
    q.includes("fashion")
  ) {
    return {
      text: "Opening our Apparel ERP page — purpose-built on SAP B1 for garment brands covering PLM, style/color/size matrices, job work, WIP tracking, and order costing.",
      link: { label: "Open Apparel ERP", href: "/industries/apparel-erp" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (
    q.includes("wms") ||
    q.includes("warehouse") ||
    q.includes("inventory") ||
    q.includes("barcode") ||
    q.includes("dispatch")
  ) {
    return {
      text: "Opening our WMS Integration page — automating GRN, barcode bin putaway, wave picking, FIFO/batch tracking, and real-time SAP B1 dispatch sync.",
      link: { label: "Open WMS Integration", href: "/services/wms-integration" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (
    q.includes("power bi") ||
    q.includes("powerbi") ||
    q.includes("dashboard") ||
    q.includes("analytics") ||
    q.includes("report") ||
    q.includes("kpi") ||
    q === "bi"
  ) {
    return {
      text: "Opening our Power BI Dashboard page — live executive KPIs, branch margin trends, inventory ageing, and automated reporting over SAP Business One & HANA.",
      link: { label: "Open Power BI Dashboard", href: "/services/power-bi" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (
    q.includes("sap") ||
    q.includes("erp") ||
    q.includes("hana") ||
    q.includes("b1")
  ) {
    return {
      text: "Opening our SAP Business One Services page — covering end-to-end ERP implementation, HANA analytics, GST compliance, and custom B1 add-ons.",
      link: { label: "Open SAP B1 Services", href: "/services/sap-b1" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (
    q.includes("demo") ||
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("quote") ||
    q.includes("contact") ||
    q.includes("enquir") ||
    q.includes("consult")
  ) {
    return {
      text: "Opening our Contact & Demo booking page — you can also click Connect with Agent below to submit your request directly from chat.",
      link: { label: "Open Contact Page", href: "/contact" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (
    q.includes("case stud") ||
    q.includes("client") ||
    q.includes("testimonial") ||
    q.includes("story")
  ) {
    return {
      text: "Opening our Client Case Studies page showcasing real outcomes across 30+ retail, apparel, and manufacturing clients.",
      link: { label: "Open Case Studies", href: "/insights/case-studies" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (q.includes("blog") || q.includes("article") || q.includes("insight")) {
    return {
      text: "Opening our Insights & Blog page covering SAP Business One playbooks, HANA optimization, and warehouse automation.",
      link: { label: "Open Blogs", href: "/insights/blog" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (q.includes("about") || q.includes("company") || q.includes("team")) {
    return {
      text: "Opening our About Techative page — 15+ years of SAP Business One excellence & expertise across 1000+ live stores.",
      link: { label: "Open About Page", href: "/about" },
      suggestConnect: true,
      autoNavigate: true,
    };
  }

  if (q.includes("support") || q.includes("ticket") || q.includes("helpdesk")) {
    return {
      text: "Existing clients can raise or track tickets anytime on our Support Portal (support.techative.in:1762) or reach our support desk at +91 97888 82076.",
      link: { label: "Open Contact Page", href: "/contact" },
      suggestConnect: true,
    };
  }

  if (
    q.includes("address") ||
    q.includes("location") ||
    q.includes("chennai") ||
    q.includes("office") ||
    q.includes("map") ||
    q.includes("email") ||
    q.includes("phone")
  ) {
    return {
      text: `Our HQ is at 11/6, MKN Rd, Ramapuram, Alandur, Chennai 600016. You can call +91 97888 82076 or reach us via our Contact page or ${["info", "techative.in"].join(String.fromCharCode(64))} anytime.`,
      link: { label: "Navigate on Google Maps", href: OFFICE_MAP_URL },
      suggestConnect: true,
    };
  }

  return {
    text: "Thanks for reaching out to Techative Solutions! Try asking about Retail POS, Manufacturing, Apparel, WMS, or Power BI to jump straight to that page — or click Connect with Agent below to speak with our team.",
    suggestConnect: true,
  };
}

export default function EnterpriseChatbot({
  defaultOpen = false,
}: {
  defaultOpen?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [mode, setMode] = useState<"chat" | "connect">("chat");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! I'm Techative's ERP Assistant. Ask about Retail POS, Manufacturing, Apparel, WMS, or Power BI to navigate directly, or connect with our agent.",
    },
  ]);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isOpen && mode === "chat") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, mode]);

  const sendUserMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (navTimerRef.current) {
      clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    const reply = getBotReply(trimmed);
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: "bot",
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
    trackEvent("cta_click", {
      cta_name: "Chatbot Prompt",
      location: "chatbot_widget",
    });

    if (reply.openConnectTab) {
      navTimerRef.current = setTimeout(() => {
        setSubmitted(false);
        setMode("connect");
      }, 450);
    } else if (
      reply.autoNavigate &&
      reply.link?.href.startsWith("/") &&
      pathname !== reply.link.href
    ) {
      const targetHref = reply.link.href;
      navTimerRef.current = setTimeout(() => {
        router.push(targetHref);
      }, 450);
    }
  };

  async function handleConnectSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    try {
      const formData = new FormData(e.currentTarget);
      formData.append("inquiryType", "Chatbot Inquiry");

      const res = await submitContactTeam(formData);

      if (!res.ok) throw new Error("Submission failed");

      trackEvent("generate_lead", {
        form_location: "chatbot_widget",
        inquiry_type: "Chatbot Inquiry",
      });

      setSubmitted(true);
      const senderName = formData.get("name")?.toString() || "there";
      setMessages((prev) => [
        ...prev,
        {
          id: `b-confirm-${Date.now()}`,
          sender: "bot",
          text: `Thank you, ${senderName}! Your message has been sent to our ERP specialist team. We'll reach out shortly.`,
        },
      ]);
    } catch {
      setSubmitError("Unable to send right now. Please call +91 97888 82076.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed bottom-3 right-2.5 sm:bottom-7 sm:right-6 z-40 flex flex-col items-end">
      {/* CHAT WINDOW */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[calc(100dvh-11rem)] flex flex-col rounded-3xl overflow-hidden bg-white border border-blue-200 shadow-[0_24px_60px_-12px_rgba(15,23,42,0.28),0_10px_24px_-6px_rgba(29,78,216,0.2)]"
          >
            {/* HEADER */}
            <div className="bg-gradient-to-r from-[#0F172A] via-[#152447] to-[#1D3B7A] text-white px-4 py-3.5 flex items-center justify-between gap-3 border-b border-brand-cyan/30">
              <div className="flex items-center gap-2.5">
                <div className="relative w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-brand-cyan" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0F172A]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold leading-tight">
                    Techative Assistant
                  </h3>
                  <p className="text-[11px] text-sky-200">
                    Online • ERP &amp; Tech Advisory
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <a
                  href="tel:+919788882076"
                  title="Call +91 97888 82076"
                  onClick={() =>
                    trackEvent("phone_call_click", {
                      location: "chatbot_header",
                    })
                  }
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-sky-200 hover:text-white transition"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  aria-label="Close chat"
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* MODE SWITCHER */}
            <div className="bg-brand-ice border-b border-blue-200/70 px-3 py-2 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMode("chat")}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold transition ${mode === "chat"
                  ? "bg-white text-brand-cobalt shadow-sm border border-blue-200"
                  : "text-slate-600 hover:text-brand-cobalt"
                  }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                ERP Assistant
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMode("connect");
                }}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold transition ${mode === "connect"
                  ? "bg-white text-brand-cobalt shadow-sm border border-blue-200"
                  : "text-slate-600 hover:text-brand-cobalt"
                  }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                Connect with Agent
              </button>
            </div>

            {/* BODY */}
            {mode === "chat" ? (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F6F9FF] min-h-[200px] max-h-[calc(100dvh-21rem)]">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"
                        }`}
                    >
                      <div
                        className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-sm ${msg.sender === "user"
                          ? "bg-brand-cobalt text-white rounded-br-sm"
                          : "bg-white border border-blue-100 text-slate-700 rounded-bl-sm"
                          }`}
                      >
                        <p>{msg.text}</p>

                        {(msg.link || msg.suggestConnect) && (
                          <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap gap-2">
                            {msg.link &&
                              (msg.link.href.startsWith("http") ? (
                                <a
                                  href={msg.link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-cobalt hover:underline"
                                >
                                  {msg.link.label}
                                  <ArrowRight className="w-3 h-3" />
                                </a>
                              ) : (
                                <Link
                                  href={msg.link.href}
                                  onClick={() => setIsOpen(false)}
                                  className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-cobalt hover:underline"
                                >
                                  {msg.link.label}
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                              ))}
                            {msg.suggestConnect && (
                              <button
                                type="button"
                                onClick={() => {
                                  setSubmitted(false);
                                  setMode("connect");
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-tint text-brand-cobalt text-[11px] font-semibold hover:bg-brand-cobalt hover:text-white transition"
                              >
                                Connect with Agent
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>



                {/* INPUT BAR */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendUserMessage(input);
                  }}
                  className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Retail POS, WMS, Power BI, SAP B1..."
                    className="flex-1 h-10 rounded-xl bg-brand-ice border border-blue-200/80 px-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="w-10 h-10 shrink-0 rounded-xl bg-brand-cobalt hover:bg-brand-cobalt-dark text-white flex items-center justify-center transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 bg-[#F6F9FF]">
                {submitted ? (
                  <div className="bg-white rounded-2xl border border-blue-200 p-5 text-center space-y-3 my-4 shadow-sm">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900">
                      Message Sent!
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Our ERP specialist team has received your inquiry and will
                      reach out shortly.
                    </p>
                    <div className="flex flex-col gap-2 pt-2">
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white text-xs font-bold transition"
                      >
                        Continue on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setMode("chat");
                        }}
                        className="text-xs font-semibold text-brand-cobalt hover:underline py-1"
                      >
                        Back to Assistant
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleConnectSubmit} className="space-y-2.5">
                    <p className="text-xs text-slate-600">
                      Fill in your details below to connect with an agent.
                    </p>

                    <input
                      name="name"
                      required
                      placeholder="Full Name*"
                      className="w-full h-9 rounded-xl bg-white border border-blue-200/80 px-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-cobalt"
                    />

                    <input
                      name="organization"
                      required
                      placeholder="Company / Organization*"
                      className="w-full h-9 rounded-xl bg-white border border-blue-200/80 px-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-cobalt"
                    />

                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="Work Email*"
                        className="w-full h-9 rounded-xl bg-white border border-blue-200/80 px-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-cobalt"
                      />
                      <input
                        name="contactNumber"
                        type="tel"
                        inputMode="numeric"
                        required
                        minLength={10}
                        maxLength={10}
                        pattern="[0-9]{10}"
                        title="Please enter a 10-digit mobile number"
                        placeholder="10-digit Phone*"
                        onInput={(e) => {
                          e.currentTarget.value = e.currentTarget.value
                            .replace(/[^0-9]/g, "")
                            .slice(0, 10);
                        }}
                        className="w-full h-9 rounded-xl bg-white border border-blue-200/80 px-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-cobalt"
                      />
                    </div>

                    <textarea
                      name="message"
                      rows={2}
                      required
                      placeholder="How can we help you? (e.g., SAP B1 Demo, Retail POS...)"
                      className="w-full rounded-xl bg-white border border-blue-200/80 px-3 py-2 text-xs sm:text-sm text-slate-900 resize-none focus:outline-none focus:ring-2 focus:ring-brand-cobalt"
                    />

                    {submitError && (
                      <p className="text-xs text-red-600 font-medium">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-2.5 rounded-full bg-gradient-to-r from-brand-cobalt to-brand-cyan hover:from-brand-cobalt-dark hover:to-sky-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition disabled:opacity-50"
                    >
                      {submitting ? "Sending..." : "Connect with Agent"}
                    </button>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING LAUNCHER BUTTON */}
      <button
        type="button"
        aria-label={isOpen ? "Close Techative Assistant" : "Open Techative Assistant"}
        onClick={() => {
          setIsOpen((prev) => !prev);
          trackEvent("cta_click", {
            cta_name: "Chatbot Toggle",
            location: "floating_right",
          });
        }}
        className="group relative inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#0F172A] via-brand-cobalt to-brand-cyan text-white p-2.5 sm:p-3.5 shadow-[0_14px_32px_-6px_rgba(29,78,216,0.48)] hover:shadow-[0_18px_38px_-6px_rgba(29,78,216,0.65)] hover:-translate-y-0.5 transition-all duration-200"
      >
        <span className="relative flex items-center justify-center">
          {isOpen ? (
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          ) : (
            <>
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0F172A]" />
            </>
          )}
        </span>
        {/* <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
          {isOpen ? "" : ""}
        </span> */}
      </button>
    </div>
  );
}
