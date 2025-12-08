import { useState } from "react";
import { Button } from "../ui/button";

export default function DonationForm() {
  const inputClass =
    "w-full px-4 py-2 !bg-transparent !border-b !text-black rounded-none !outline-none !ring-0 focus:!outline-none focus:!ring-0 focus-visible:!outline-none focus-visible:!ring-0";
  const selectClass =
    "w-full px-4 py-2 !border-b !p-2 rounded !text-black  appearance-none !focus:outline-none focus:ring-0 focus:ring-yellow-400 !bg-bgBlack";

  const [donationDetails, setDonationDetails] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    purpose: "",
    amount: "",
    stage: "",
    message: "",
  });

  const [docs, setDocs] = useState<File | undefined>();
  const [agree, setAgree] = useState(false);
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

    if (!validateEmail(donationDetails.email)) {
      setFormError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    const formData = new FormData();
    for (const key in donationDetails) {
      formData.append(
        key,
        donationDetails[key as keyof typeof donationDetails]
      );
    }
    if (docs) formData.append("docs", docs);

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
          Thank you for your support! We&apos;ll be in touch shortly.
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
        <div>
          <label className="text-bgWhite font-semibold">
            Full Name / Organization Name
          </label>
          <input
            className={inputClass}
            type="text"
            required
            value={donationDetails.name}
            onChange={(e) =>
              setDonationDetails({ ...donationDetails, name: e.target.value })
            }
            placeholder="Full Name"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-bgWhite font-semibold">Email Address</label>
            <input
              className={inputClass}
              type="email"
              required
              value={donationDetails.email}
              onChange={(e) =>
                setDonationDetails({
                  ...donationDetails,
                  email: e.target.value,
                })
              }
              placeholder="Email"
            />
          </div>

          <div>
            <label className="text-bgWhite font-semibold">Phone Number</label>
            <input
              className={inputClass}
              type="tel"
              value={donationDetails.phone}
              onChange={(e) =>
                setDonationDetails({
                  ...donationDetails,
                  phone: e.target.value,
                })
              }
              placeholder="Phone"
            />
          </div>
        </div>
        <div>
          <label className="text-bgWhite font-semibold">Are you a:</label>
          <div className="flex flex-wrap gap-3 text-bgWhite">
            {[
              "Individual",
              "Startup",
              "Investor",
              "Company",
              "CSR Sponsor",
              "Other",
            ].map((role) => (
              <label key={role} className="flex items-center gap-1">
                <input
                  type="radio"
                  value={role}
                  checked={donationDetails.role === role}
                  onChange={(e) =>
                    setDonationDetails({
                      ...donationDetails,
                      role: e.target.value,
                    })
                  }
                />
                {role}
              </label>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-bgWhite font-semibold">Purpose</label>
            <select
              className={selectClass}
              required
              value={donationDetails.purpose}
              onChange={(e) =>
                setDonationDetails({
                  ...donationDetails,
                  purpose: e.target.value,
                })
              }
            >
              <option value="" disabled>
                Select Purpose
              </option>
              <option>Donation</option>
              <option>Investment</option>
              <option>CSR</option>
              <option>Grant</option>
              <option>Partnership Funding</option>
            </select>
          </div>
          <div>
            <label className="text-bgWhite font-semibold">
              Preferred Investment Stage
            </label>
            <select
              className={selectClass}
              value={donationDetails.stage}
              onChange={(e) =>
                setDonationDetails({
                  ...donationDetails,
                  stage: e.target.value,
                })
              }
            >
              <option value="" disabled>
                Select Stage (if applicable)
              </option>
              <option>Seed</option>
              <option>Pre-Series A</option>
              <option>Series A+</option>
              <option>Revenue Sharing</option>
              <option>Equity</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-bgWhite font-semibold">Amount</label>
          <input
            className={inputClass}
            type="number"
            required
            value={donationDetails.amount}
            onChange={(e) =>
              setDonationDetails({
                ...donationDetails,
                amount: e.target.value,
              })
            }
          />
        </div>

        <div>
          <label className="text-bgWhite font-semibold">Message / Note</label>
          <textarea
            className={inputClass}
            rows={4}
            value={donationDetails.message}
            onChange={(e) =>
              setDonationDetails({
                ...donationDetails,
                message: e.target.value,
              })
            }
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-bgWhite font-semibold">
            Upload NDA / Docs
          </label>
          <input
            type="file"
            className="text-blue-500 border border-blue-300 p-1 rounded-lg file:bg-blue-300 file:text-white file:shadow-none file:rounded-xl file:font-dmsan file:px-2"
            onChange={(e) =>
              setDocs(e.target.files ? e.target.files[0] : undefined)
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
          <span>I agree to be contacted and receive updates.</span>
        </label>

        {formError && <p className="text-red-500">{formError}</p>}

        <Button
          variant="blueHover"
          type="submit"
          disabled={isLoading || !agree}
        >
          {isLoading ? "Sending..." : "Contribute Now"}
        </Button>
      </div>
    </form>
  );
}
