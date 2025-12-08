import { useState } from "react";
import { Button } from "../ui/button";

export default function CollaborationForm() {
  const inputClass =
    "w-full px-4 py-2 !bg-transparent !border-b !text-black rounded-none !outline-none !ring-0 focus:!outline-none focus:!ring-0 focus-visible:!outline-none focus-visible:!ring-0";
  const selectClass =
    "w-full px-4 py-2 !border-b !p-2 rounded !text-black  appearance-none !focus:outline-none focus:ring-0 focus:ring-yellow-400 !bg-bgBlack";

  const [collabDetails, setCollabDetails] = useState({
    name: "",
    email: "",
    entityType: "",
    goals: "",
    website: "",
    source: "",
    areas: [] as string[],
  });

  const [file, setFile] = useState<File | undefined>();
  const [agree, setAgree] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const collaborationAreas = [
    "Technology Partnership",
    "Product Development",
    "AI/LLM Projects",
    "Content Creation",
    "Joint Venture",
    "Investment / CSR",
    "Mentoring / Events",
    "Other",
  ];

  const handleAreaChange = (area: string) => {
    setCollabDetails((prev) => {
      const areas = prev.areas.includes(area)
        ? prev.areas.filter((a) => a !== area)
        : [...prev.areas, area];
      return { ...prev, areas };
    });
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    if (!validateEmail(collabDetails.email)) {
      setFormError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    const formData = new FormData();
    for (const key in collabDetails) {
      const value = collabDetails[key as keyof typeof collabDetails];

      if (Array.isArray(value)) {
        value.forEach((item) => {
          formData.append(`${key}[]`, String(item));
        });
      } else {
        formData.append(key, String(value));
      }
    }

    if (file) formData.append("file", file);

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
          Thank you for reaching out! We&apos;ll be in touch soon.
        </p>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 border border-gray-300 rounded-lg p-6 shadow-md bg-bgBlack"
    >
      <div className="flex flex-col gap-4 font-geist">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-bgWhite font-semibold">Name</label>
            <input
              className={inputClass}
              type="text"
              required
              value={collabDetails.name}
              onChange={(e) =>
                setCollabDetails({ ...collabDetails, name: e.target.value })
              }
            />
          </div>
          <div>
            <label className="text-bgWhite font-semibold">
              Organization / Startup / Freelancer
            </label>
            <select
              className={selectClass}
              required
              value={collabDetails.entityType}
              onChange={(e) =>
                setCollabDetails({
                  ...collabDetails,
                  entityType: e.target.value,
                })
              }
            >
              <option value="" disabled>
                Select One
              </option>
              <option>Organization</option>
              <option>Startup</option>
              <option>Freelancer</option>
              <option>Individual</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-bgWhite font-semibold">Email Address</label>
          <input
            className={inputClass}
            type="email"
            required
            value={collabDetails.email}
            onChange={(e) =>
              setCollabDetails({ ...collabDetails, email: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-bgWhite font-semibold">
            Area of Collaboration
          </label>
          <div className="flex flex-wrap gap-3 text-bgWhite">
            {collaborationAreas.map((area) => (
              <label key={area} className="flex items-center gap-1">
                <input
                  type="checkbox"
                  value={area}
                  checked={collabDetails.areas.includes(area)}
                  onChange={() => handleAreaChange(area)}
                  className="bg-bgBlack"
                />
                {area}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="text-bgWhite font-semibold">
            Collaboration Goals
          </label>
          <textarea
            className={inputClass}
            rows={4}
            required
            value={collabDetails.goals}
            onChange={(e) =>
              setCollabDetails({ ...collabDetails, goals: e.target.value })
            }
          />
        </div>

        <div>
          <label className="text-bgWhite font-semibold">
            Website / Portfolio URL (Optional)
          </label>
          <input
            className={inputClass}
            type="url"
            value={collabDetails.website}
            onChange={(e) =>
              setCollabDetails({ ...collabDetails, website: e.target.value })
            }
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-bgWhite font-semibold">
            Upload Proposal / Deck / CV (Optional)
          </label>
          <input
            type="file"
            className="text-blue-500 border border-blue-300 p-1 rounded-lg file:bg-blue-300 file:text-white file:shadow-none file:rounded-xl file:font-dmsan file:px-2"
            onChange={(e) =>
              setFile(e.target.files ? e.target.files[0] : undefined)
            }
          />
        </div>

        <div>
          <label className="text-bgWhite font-semibold">
            How did you hear about us?
          </label>
          <input
            className={inputClass}
            type="text"
            value={collabDetails.source}
            onChange={(e) =>
              setCollabDetails({ ...collabDetails, source: e.target.value })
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
          <span>I agree to collaborate under mutual NDA terms.</span>
        </label>

        {formError && <p className="text-red-500">{formError}</p>}

        <Button
          variant="blueHover"
          type="submit"
          disabled={isLoading || !agree}
        >
          {isLoading ? "Sending..." : "Start Collaboration"}
        </Button>
      </div>
    </form>
  );
}
