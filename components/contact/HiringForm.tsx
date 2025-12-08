import { useState } from "react";
import { Button } from "../ui/button";

export default function HiringForm() {
  const inputClass =
    "w-full px-4 py-2 !bg-transparent !border-b !text-black rounded-none !outline-none !ring-0 focus:!outline-none focus:!ring-0 focus-visible:!outline-none focus-visible:!ring-0";
  const selectClass =
    "w-full px-4 py-2 !border-b !p-2 rounded !text-black  appearance-none !focus:outline-none focus:ring-0 focus:ring-yellow-400 !bg-bgBlack";

  const [hiringFormDetails, setHiringFromDetails] = useState({
    name: "",
    email: "",
    linkedin: "",
    applyingFor: "",
    preferedDepartment: "",
    experience: "",
    salary: "",
    date: "",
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setFormError("");

    if (!validateEmail(hiringFormDetails.email)) {
      setFormError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("full_Name", hiringFormDetails.name);
    formData.append("email", hiringFormDetails.email);
    formData.append("mobile", hiringFormDetails.linkedin);
    formData.append("company", hiringFormDetails.applyingFor);
    formData.append("projectType", hiringFormDetails.preferedDepartment);
    formData.append("projectBudget", hiringFormDetails.experience);
    formData.append("timeline", hiringFormDetails.salary);
    formData.append("description", hiringFormDetails.date);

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
      <section className="h-[30svh] font-jakarta flex items-center justify-center">
        <p className="font-jakarta text-4xl text-bgWhite">
          Thanks for your submission! Our Team will contact you shortly
        </p>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 border border-gray-300 rounded-lg p-6 shadow-md bg-bgBlack flex flex-col"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-black font-semibold">Full Name</label>
          <input
            className={inputClass}
            type="text"
            name="name"
            placeholder="Full Name"
            required
            value={hiringFormDetails.name}
            onChange={(e) =>
              setHiringFromDetails((prev) => ({
                ...prev,
                name: e.target.value,
              }))
            }
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-black font-semibold">Email</label>
          <input
            className={inputClass}
            type="email"
            name="email"
            placeholder="Email"
            required
            value={hiringFormDetails.email}
            onChange={(e) =>
              setHiringFromDetails((prev) => ({
                ...prev,
                email: e.target.value,
              }))
            }
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-black font-semibold">
          LinkedIn / Portfolio URL
        </label>
        <input
          className={inputClass}
          type="url"
          name="linkedin"
          placeholder="LinkedIn / Portfolio URL"
          required
          value={hiringFormDetails.linkedin}
          onChange={(e) =>
            setHiringFromDetails((prev) => ({
              ...prev,
              linkedin: e.target.value,
            }))
          }
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-black font-semibold">Applying For</label>
          <select
            className={selectClass}
            name="applying_for"
            required
            value={hiringFormDetails.applyingFor}
            onChange={(e) =>
              setHiringFromDetails((prev) => ({
                ...prev,
                applyingFor: e.target.value,
              }))
            }
          >
            <option value="" disabled>
              Select Type
            </option>
            <option>Full-Time</option>
            <option>Internship</option>
            <option>Contract</option>
            <option>Freelancer</option>
            <option>Part-time</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-black font-semibold">
            Preferred Department
          </label>
          <select
            className={selectClass}
            name="department"
            required
            value={hiringFormDetails.preferedDepartment}
            onChange={(e) =>
              setHiringFromDetails((prev) => ({
                ...prev,
                preferedDepartment: e.target.value,
              }))
            }
          >
            <option value="" disabled>
              Select Department
            </option>
            <option>Development</option>
            <option>Design</option>
            <option>Marketing</option>
            <option>Project Management</option>
            <option>DevOps</option>
            <option>AI</option>
            <option>Others</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-black font-semibold">Experience Level</label>
          <select
            className={selectClass}
            name="experience"
            required
            value={hiringFormDetails.experience}
            onChange={(e) =>
              setHiringFromDetails((prev) => ({
                ...prev,
                experience: e.target.value,
              }))
            }
          >
            <option value="" disabled>
              Select Experience
            </option>
            <option>Fresher</option>
            <option>1-3 Years</option>
            <option>3-5 Years</option>
            <option>5+ Years</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-black font-semibold">
            Expected Monthly Compensation
          </label>
          <input
            className={inputClass}
            type="text"
            name="compensation"
            placeholder="Expected Monthly Compensation (Optional)"
            value={hiringFormDetails.salary}
            onChange={(e) =>
              setHiringFromDetails((prev) => ({
                ...prev,
                salary: e.target.value,
              }))
            }
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-black font-semibold">Resume</label>
        <input
          className="text-blue-500 border border-blue-300 p-1 rounded-lg file:bg-blue-300 file:text-white file:shadow-none file:rounded-xl file:font-dmsan file:px-2"
          type="file"
          name="resume"
          required
          onChange={(e) => {
            if (e.target.files !== null) {
              setDocs(e.target.files[0]);
            }
          }}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-black font-semibold">Available Start Date</label>
        <input
          className={selectClass}
          type="date"
          name="start_date"
          required
          value={hiringFormDetails.date}
          onChange={(e) =>
            setHiringFromDetails((prev) => ({
              ...prev,
              date: e.target.value,
            }))
          }
        />
      </div>

      <label className="flex items-center space-x-2 text-bgWhite">
        <input
          type="checkbox"
          required
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />
        <span>I agree to share my project details securely.</span>
      </label>

      {formError && <p className="text-red-500">{formError}</p>}

      <Button variant="blueHover" type="submit" disabled={isLoading || !agree}>
        {isLoading ? "Sending..." : "Submit"}
      </Button>
    </form>
  );
}
