"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

export default function PublishContactForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState("");
  const [inquiryType, setInquiryType] = useState("General");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !organization.trim() || !phone.trim() || !industry) {
      setErrorMsg("Please complete all required fields marked with *.");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("organization", organization.trim());
      formData.append("contactNumber", phone.trim());
      formData.append("industry", industry);
      formData.append("inquiryType", inquiryType);
      formData.append("message", message.trim());

      const res = await fetch("/api/contactTeam", {
        method: "POST",
        body: formData,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(
          data.error || "Unable to send your request. Please try again.",
        );
        return;
      }

      trackEvent("generate_lead", {
        form_location: "contact_page",
        inquiry_type: inquiryType,
      });
      try {
        localStorage.setItem("userEmail", email.trim());
        localStorage.setItem("userPhone", phone.trim());
      } catch {
        // ignore storage errors
      }
      router.push("/contact/success");
    } catch {
      setErrorMsg(
        "Something went wrong. Please call +91 97888 82076 or email info@techative.in.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      id="demo-form"
      className="cform rv d1"
      onSubmit={handleSubmit}
      noValidate
    >
      <h2>Book a free demo</h2>
      <p>
        Tell us which workflow you want to see in SAP Business One. Fields
        marked <span className="req">*</span> are required.
      </p>

      <div className="row2">
        <div className="field">
          <label htmlFor="f-name">
            Name <span className="req">*</span>
          </label>
          <input
            id="f-name"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="f-email">
            Email <span className="req">*</span>
          </label>
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="f-org">
            Organisation <span className="req">*</span>
          </label>
          <input
            id="f-org"
            name="organization"
            autoComplete="organization"
            required
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="f-phone">
            Contact number <span className="req">*</span>
          </label>
          <input
            id="f-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 97888 82076"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="f-ind">
            Industry <span className="req">*</span>
          </label>
          <select
            id="f-ind"
            name="industry"
            required
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
          >
            <option value="">Select</option>
            <option>Retail</option>
            <option>Manufacturing</option>
            <option>Apparel &amp; textile</option>
            <option>Trading &amp; distribution</option>
            <option>Trading</option>
            <option>Other</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-type">
            Enquiry type <span className="req">*</span>
          </label>
          <select
            id="f-type"
            name="type"
            required
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
          >
            <option value="General">General</option>
            <option value="Sales">Sales</option>
            <option value="Support">Support</option>
            <option value="Partnership">Partnership</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="f-msg">Message</label>
        <textarea
          id="f-msg"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      {errorMsg && (
        <p
          role="alert"
          style={{
            color: "#dc2626",
            fontSize: "14px",
            marginTop: "6px",
            fontWeight: 600,
          }}
        >
          {errorMsg}
        </p>
      )}

      <button className="btn btn-primary" type="submit" disabled={submitting}>
        {submitting ? (
          "Sending request…"
        ) : (
          <>
            Send request{" "}
            <svg className="arr" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </>
        )}
      </button>

      <p className="fine">
        Your enquiry is sent directly to our Chennai SAP consulting team.
      </p>
    </form>
  );
}
