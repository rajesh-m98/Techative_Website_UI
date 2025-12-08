import { useState } from "react";
import { Button } from "../ui/button";

export default function ProjectForm() {
  const inputClass =
    "w-full px-4 py-2 !bg-transparent !border-b !text-black rounded-none !outline-none !ring-0 focus:!outline-none focus:!ring-0 focus-visible:!outline-none focus-visible:!ring-0";
  const selectClass =
    "w-full px-4 py-2 !border-b !p-2 rounded !text-black  appearance-none !focus:outline-none focus:ring-0 focus:ring-yellow-400 !bg-bgBlack";

  const [projectFormDetails, setProjectFromDetails] = useState({
    name: "",
    email: "",
    mobile: "",
    company: "",
    projectType: "",
    projectBudget: "",
    timeline: "",
    description: "",
  });

  const [agree, setAgree] = useState<boolean>(false);

  const [docs, setDocs] = useState<File | undefined>();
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
    console.log(projectFormDetails);
    setIsLoading(true);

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
    formData.append("projectBudget", projectFormDetails.projectBudget);
    formData.append("timeline", projectFormDetails.timeline);
    formData.append("description", projectFormDetails.description);
    if (docs) {
      formData.append("docs", docs);
    }

    const response = await fetch("/api/contactTeam", {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      setIsSuccess(true);
    } else {
      alert("Something went wrong!");
    }

    setIsLoading(false);
  };

  if (isSuccess) {
    return (
      <section className="h-[30svh] flex items-center justify-center">
        <p className="font-jakarta text-4xl text-bgWhite">
          Thanks for your submission! Our Team will contact you shortly
        </p>
      </section>
    );
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 border border-gray-300 rounded-lg p-6 shadow-md bg-bgBlack font-jakarta"
    >
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-bgWhite font-semibold">Full Name</label>
            <input
              className={inputClass}
              type="text"
              placeholder="Full Name"
              required
              value={projectFormDetails.name}
              onChange={(e) => {
                setProjectFromDetails((prev) => {
                  return {
                    ...prev,
                    name: e.target.value,
                  };
                });
              }}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-bgWhite font-semibold">Company Name</label>
            <input
              className={inputClass}
              type="text"
              placeholder="Company / Startup Name (Optional)"
              value={projectFormDetails.company}
              onChange={(e) => {
                setProjectFromDetails((prev) => {
                  return {
                    ...prev,
                    company: e.target.value,
                  };
                });
              }}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-bgWhite font-semibold">Email</label>
            <input
              className={inputClass}
              type="email"
              placeholder="Email"
              required
              value={projectFormDetails.email}
              onChange={(e) => {
                setProjectFromDetails((prev) => {
                  return {
                    ...prev,
                    email: e.target.value,
                  };
                });
              }}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-bgWhite font-semibold">Mobile Number</label>
            <input
              className={inputClass}
              type="tel"
              placeholder="Phone Number"
              required
              value={projectFormDetails.mobile}
              onChange={(e) => {
                setProjectFromDetails((prev) => {
                  return {
                    ...prev,
                    mobile: e.target.value,
                  };
                });
              }}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-bgWhite font-semibold">
              Type of Project
            </label>
            <div className="relative">
              <select
                className={selectClass}
                required
                defaultValue=""
                value={projectFormDetails.projectType}
                onChange={(e) => {
                  setProjectFromDetails((prev) => {
                    return {
                      ...prev,
                      projectType: e.target.value,
                    };
                  });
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
                  className="w-4 h-4 text-gray-500"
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
          <div className="flex flex-col gap-1">
            <label className="text-bgWhite font-semibold">
              Project Budget Range
            </label>
            <input
              className={inputClass}
              type="text"
              placeholder="Project Budget Range"
              required
              value={projectFormDetails.projectBudget}
              onChange={(e) => {
                setProjectFromDetails((prev) => {
                  return {
                    ...prev,
                    projectBudget: e.target.value,
                  };
                });
              }}
            />
          </div>
          <div className="flex flex-col gap-1 md:col-span-2 lg:col-span-1">
            <label className="text-bgWhite font-semibold">Timeline</label>
            <div className="relative">
              <select
                className={selectClass}
                required
                defaultValue=""
                value={projectFormDetails.timeline}
                onChange={(e) => {
                  setProjectFromDetails((prev) => {
                    return {
                      ...prev,
                      timeline: e.target.value,
                    };
                  });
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
                  className="w-4 h-4 text-gray-500"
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
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-bgWhite font-semibold">
          Description of the Project
        </label>
        <textarea
          className={inputClass}
          placeholder="Description of the Project"
          rows={4}
          required
          value={projectFormDetails.description}
          onChange={(e) => {
            setProjectFromDetails((prev) => {
              return {
                ...prev,
                description: e.target.value,
              };
            });
          }}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-bgWhite font-semibold">
          Upload your Documents
        </label>
        <input
          className={
            "text-blue-500 border border-blue-300 p-1 rounded-lg file:bg-blue-300 file:text-white file:shadow-none file:rounded-xl file:font-dmsan file:px-2"
          }
          type="file"
          onChange={(e) => {
            if (e.target.files !== null) {
              setDocs(e.target.files[0]);
            }
          }}
        />
      </div>
      <label className="flex items-center space-x-2 text-bgWhite">
        <input
          type="checkbox"
          required
          checked={agree}
          onChange={(e) => {
            if (e.target.checked) {
              setAgree(true);
            } else {
              setAgree(false);
            }
          }}
        />
        <span>I agree to share my project details securely.</span>
      </label>
      {formError && <p className="text-red-500">{formError}</p>}
      <Button variant="blueHover" type="submit" disabled={isLoading || !agree}>
        {isLoading ? "Sending..." : "Submit"} Inquiry
      </Button>
    </form>
  );
}
