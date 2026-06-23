"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const INSTITUTION_TYPES = [
  "University / Higher Ed",
  "Primary / Secondary School",
  "Creative Studio / NGO",
  "Government Agency",
];

/**
 * Wholesale inquiry form. With no backend yet it confirms locally via a toast;
 * wire to the lead/CRM API later inside `handleSubmit`.
 */
export function InquiryForm() {
  const [form, setForm] = useState({
    institution: "",
    type: "",
    email: "",
    requirements: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: POST to backend
    toast.success("Inquiry received", {
      description:
        "Thanks — our wholesale team will reach out with a bespoke quote shortly.",
    });
    setForm({ institution: "", type: "", email: "", requirements: "" });
  };

  return (
    <div
      id="inquiry"
      className="scroll-mt-24 border border-border bg-card p-8 md:p-10"
    >
      <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
        Wholesale Inquiry Form
      </h3>
      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label
              htmlFor="institution"
              className="label-track text-xs font-semibold text-muted-foreground"
            >
              Institution Name
            </Label>
            <Input
              id="institution"
              type="text"
              required
              value={form.institution}
              onChange={(e) =>
                setForm((f) => ({ ...f, institution: e.target.value }))
              }
              placeholder="e.g. University of Lagos"
              className="h-12 rounded-none bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="type"
              className="label-track text-xs font-semibold text-muted-foreground"
            >
              Type of Institution
            </Label>
            <select
              id="type"
              required
              value={form.type}
              onChange={(e) =>
                setForm((f) => ({ ...f, type: e.target.value }))
              }
              className="h-12 w-full rounded-none border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="" disabled>
                Select...
              </option>
              {INSTITUTION_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="label-track text-xs font-semibold text-muted-foreground"
          >
            Contact Email
          </Label>
          <Input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) =>
              setForm((f) => ({ ...f, email: e.target.value }))
            }
            placeholder="procurement@institution.edu.ng"
            className="h-12 rounded-none bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="requirements"
            className="label-track text-xs font-semibold text-muted-foreground"
          >
            Tell Us About Your Requirements
          </Label>
          <textarea
            id="requirements"
            rows={4}
            value={form.requirements}
            onChange={(e) =>
              setForm((f) => ({ ...f, requirements: e.target.value }))
            }
            placeholder="Estimated annual volume, specific brands required, etc."
            className="w-full rounded-none border border-input bg-background p-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-none bg-brand py-4 text-sm font-semibold tracking-wide text-brand-foreground transition-colors hover:bg-brand-dark"
        >
          Submit Bulk Inquiry
        </button>
      </form>
    </div>
  );
}
