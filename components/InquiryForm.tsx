"use client";

import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { PhoneCountryField } from "@/components/PhoneCountryField";
import { normalizeInquiryPhone } from "@/lib/inquiry-phone";
import { TrackedLink } from "@/components/TrackedLink";
import { getWhatsAppHref } from "@/lib/site-data";
import { identifyTikTokUser, trackTikTokEvent } from "@/lib/tiktok-events";

type SubmitState = "idle" | "submitting" | "success" | "error";

const buyerTypes = ["Brand", "Importer / Distributor", "Retailer / Online Seller", "Gym / Sports Club", "School", "Other"];

export function InquiryForm({
  compact = false,
  categories,
  initialCategory,
  initialProductType,
  whatsappNumber
}: {
  compact?: boolean;
  categories: string[];
  initialCategory?: string;
  initialProductType?: string;
  whatsappNumber?: string;
}) {
  const categoryOptions = [...new Set(categories.map((name) => name.replace(/\s+/g, " ").trim()).filter(Boolean))];
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");
  const [phoneFieldKey, setPhoneFieldKey] = useState(0);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setState("submitting");
    setMessage("");

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const phone = normalizeInquiryPhone(String(payload.whatsapp ?? ""), String(payload.whatsappRegion ?? ""));
      if ("error" in phone) throw new Error(phone.error);

      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = (await response.json()) as {
        success: boolean;
        message: string;
        eventIds?: {
          submitForm?: string;
          lead?: string;
        };
      };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed.");
      }

      identifyTikTokUser({
        email: formData.get("email"),
        phone: phone.whatsapp
      });
      trackTikTokEvent("SubmitForm", {
        form_name: "Wholesale Inquiry",
        event_id: result.eventIds?.submitForm
      });
      trackTikTokEvent("Lead", {
        form_name: "Wholesale Inquiry",
        event_id: result.eventIds?.lead
      });

      form.reset();
      setPhoneFieldKey((key) => key + 1);
      setState("success");
      setMessage("Thank you. We have received your inquiry. You can also contact us directly on WhatsApp for a faster quote.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Please try again later.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "grid gap-4" : "grid gap-4 rounded-[8px] bg-white p-5 shadow-soft sm:p-7"}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2"><Field label="Email" name="email" type="email" required /></div>
        <div className="grid min-w-0 gap-4 sm:grid-cols-2 md:col-span-2">
          <PhoneCountryField key={phoneFieldKey} />
          <Field label="WhatsApp" name="whatsapp" type="tel" maxLength={80} />
        </div>
        <SelectField label="Product Category" name="productCategory" defaultValue={initialCategory} options={[...new Set([...categoryOptions, "Other"])]} />
        <Field label="Product Type" name="productType" defaultValue={initialProductType} placeholder="e.g. TPE yoga mat, massage gun, speed rope" maxLength={140} />
        <SelectField label="Buyer Type" name="buyerType" options={buyerTypes} />
        <Field label="Required Quantity (units)" name="quantity" placeholder="e.g. 500" inputMode="numeric" pattern="[1-9][0-9]*" maxLength={80} />
        <div className="md:col-span-2">
          <Field
            label="Target Country & Customization Notes (Optional)"
            name="message"
            placeholder="e.g. Ship to USA / EU, custom logo + retail box, sample needed"
            maxLength={500}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={state === "submitting"}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-ink px-6 text-sm font-semibold text-white transition hover:bg-graphite disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send size={18} />
        {state === "submitting" ? "Submitting..." : "Submit Inquiry"}
      </button>

      {message ? (
        <div
          className={`rounded-[8px] border px-4 py-3 text-sm ${
            state === "success" ? "border-ocean/30 bg-ocean/10 text-ink" : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          <p>{message}</p>
          {state === "success" ? (
            <TrackedLink
              href={getWhatsAppHref(
                initialProductType
                  ? `Hello, I just submitted an inquiry for ${initialProductType} and would like a wholesale OEM quote.`
                  : undefined,
                whatsappNumber
              )}
              target="_blank"
              rel="noreferrer"
              eventName="Contact"
              eventProperties={{ contact_method: "whatsapp", location: "inquiry_success" }}
              className="mt-3 inline-flex items-center gap-2 font-semibold text-ocean"
            >
              <MessageCircle size={17} />
              Contact on WhatsApp
            </TrackedLink>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  inputMode,
  pattern,
  maxLength,
  defaultValue
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  pattern?: string;
  maxLength?: number;
  defaultValue?: string;
}) {
  return (
    <label className="grid min-w-0 gap-2 text-sm font-medium text-graphite">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        inputMode={inputMode}
        pattern={pattern}
        maxLength={maxLength}
        defaultValue={defaultValue}
        className="h-12 min-w-0 rounded-[8px] border border-line bg-white px-3 text-ink outline-none transition focus:border-ocean"
      />
    </label>
  );
}

function SelectField({ label, name, options, defaultValue = "" }: { label: string; name: string; options: string[]; defaultValue?: string }) {
  return (
    <label className="grid min-w-0 gap-2 text-sm font-medium text-graphite">
      {label}
      <select
        name={name}
        defaultValue={defaultValue}
        className="h-12 min-w-0 rounded-[8px] border border-line bg-white px-3 text-ink outline-none transition focus:border-ocean"
      >
        <option value="">Select an option</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}
