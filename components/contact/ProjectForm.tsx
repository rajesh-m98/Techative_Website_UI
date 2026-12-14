import { useState } from "react";
import { Button } from "../ui/button";
import { trackEvent } from "@/lib/analytics";

export default function ProjectForm() {
  const inputClass =
    "w-full h-11 px-3.5 rounded-xl bg-brand-ice border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition";
  const selectClass =
    "w-full h-11 px-3.5 rounded-xl bg-brand-ice border border-slate-200 text-sm text-slate-900 appearance-none focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition";

  const [projectFormDetails, setProjectFromDetails] = useState({
    name: "",
    email: "",
    mobile: "",
    company: "",
    projectType: "",
    companyTurnover: "",
    timeline: "",
    description: "",
  });

  const [agree, setAgree] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setFormError("");

    if (!validateEmail(projectFormDetails.email)) {
      setFormError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    if (!validatePhone(projectFormDetails.mobile)) {
      setFormError("Please enter a valid 10-digit phone number.");
      setIsLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("full_Name", projectFormDetails.name);
    formData.append("email", projectFormDetails.email);
    formData.append("mobile", projectFormDetails.mobile);
    formData.append("company", projectFormDetails.company);
    formData.append("projectType", projectFormDetails.projectType);
    formData.append("companyTurnover", projectFormDetails.companyTurnover);
    formData.append("timeline", projectFormDetails.timeline);
    formData.append("description", projectFormDetails.description);

    try {
      const response = await fetch("/api/contactTeam", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        trackEvent("generate_lead", {
          form_location: "service_project_form",
          inquiry_type: projectFormDetails.projectType || "Project",
        });
        setIsSuccess(true);
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <section className="py-10 flex items-center justify-center text-center">
        <div className="space-y-2">
          <p className="text-xl sm:text-2xl font-bold text-slate-900">
            Thanks for your submission!
          </p>
          <p className="text-sm text-slate-600">
            Our team will contact you shortly.
          </p>
        </div>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700">
            Full Name*
          </label>
          <input
            className={inputClass}
            type="text"
            placeholder="Full Name"
            required
            value={projectFormDetails.name}
            onChange={(e) => {
              setProjectFromDetails((prev) => ({
                ...prev,
                name: e.target.value,
              }));
            }}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700">
            Company Name
          </label>
          <input
            className={inputClass}
            type="text"
            placeholder="Company / Startup Name (Optional)"
            value={projectFormDetails.company}
            onChange={(e) => {
              setProjectFromDetails((prev) => ({
                ...prev,
                company: e.target.value,
              }));
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700">
            Email*
          </label>
          <input
            className={inputClass}
            type="email"
            placeholder="you@company.com"
            required
            value={projectFormDetails.email}
            onChange={(e) => {
              setProjectFromDetails((prev) => ({
                ...prev,
                email: e.target.value,
              }));
            }}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700">
            Mobile Number*
          </label>
          <input
            className={inputClass}
            type="tel"
            inputMode="numeric"
            placeholder="10-digit Phone Number"
            required
            minLength={10}
            maxLength={10}
            pattern="[0-9]{10}"
            title="Please enter a 10-digit mobile number"
            value={projectFormDetails.mobile}
            onChange={(e) => {
              setProjectFromDetails((prev) => ({
                ...prev,
                mobile: e.target.value.replace(/[^0-9]/g, "").slice(0, 10),
              }));
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700">
            Type of Project*
          </label>
          <div className="relative">
            <select
              className={selectClass}
              required
              value={projectFormDetails.projectType}
              onChange={(e) => {
                setProjectFromDetails((prev) => ({
                  ...prev,
                  projectType: e.target.value,
                }));
              }}
            >
              <option value="" disabled>
                Type of Project
              </option>
              <option>Web App</option>
              <option>Mobile App</option>
              <option>AI/LLM App</option>
              <option>E-commerce</option>
              <option>Custom ERP</option>
              <option>Design Project</option>
              <option>Other</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              <svg
                className="w-4 h-4 text-slate-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700">
            Company Turnover*
          </label>
          <div className="relative">
            <select
              className={selectClass}
              required
              value={projectFormDetails.companyTurnover}
              onChange={(e) => {
                setProjectFromDetails((prev) => ({
                  ...prev,
                  companyTurnover: e.target.value,
                }));
              }}
            >
              <option value="" disabled>
                Company Turnover
              </option>
              <option>15Cr – 25Cr</option>
              <option>25Cr – 50Cr</option>
              <option>50Cr+</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              <svg
                className="w-4 h-4 text-slate-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700">
            Timeline*
          </label>
          <div className="relative">
            <select
              className={selectClass}
              required
              value={projectFormDetails.timeline}
              onChange={(e) => {
                setProjectFromDetails((prev) => ({
                  ...prev,
                  timeline: e.target.value,
                }));
              }}
            >
              <option value="" disabled>
                Timeline
              </option>
              <option>ASAP</option>
              <option>1-2 Months</option>
              <option>3-6 Months</option>
              <option>Flexible</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              <svg
                className="w-4 h-4 text-slate-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-slate-700">
          Description of the Project*
        </label>
        <textarea
          className="w-full px-3.5 py-2.5 rounded-xl bg-brand-ice border border-slate-200 text-sm text-slate-900 resize-none focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
          placeholder="Describe your project goals..."
          rows={4}
          required
          value={projectFormDetails.description}
          onChange={(e) => {
            setProjectFromDetails((prev) => ({
              ...prev,
              description: e.target.value,
            }));
          }}
        />
      </div>

      <label className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={agree}
          onChange={(e) => {
            setAgree(e.target.checked);
          }}
          className="rounded border-slate-300 text-brand-cobalt focus:ring-brand-cobalt"
        />
        <span>I agree to share my project details securely.</span>
      </label>

      {formError && (
        <p className="text-xs text-red-600 font-medium">{formError}</p>
      )}

      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={isLoading || !agree}
          className="rounded-full bg-brand-cobalt hover:bg-brand-cobalt-dark text-white px-7 py-2.5 text-sm font-semibold"
        >
          {isLoading ? "Sending..." : "Submit Inquiry"}
        </Button>
      </div>
    </form>
  );
}
