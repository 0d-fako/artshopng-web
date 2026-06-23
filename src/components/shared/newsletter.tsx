"use client";

import { useState } from "react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

/**
 * Newsletter signup. With no backend it confirms locally; wire to the
 * marketing/CMS API later inside `handleSubmit`.
 */
export function Newsletter({
  className,
  placeholder = "Enter your email",
  cta = "Subscribe",
}: {
  className?: string;
  placeholder?: string;
  cta?: string;
}) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // TODO: POST to /subscribe once the backend is available.
    toast.success("You're on the list!", {
      description: "Thanks for subscribing to ArtShopNG.",
    });
    setEmail("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex w-full max-w-md gap-2", className)}
    >
      <Input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        aria-label="Email address"
        className="h-12 flex-1 rounded bg-background"
      />
      <button
        type="submit"
        className="h-12 shrink-0 rounded bg-brand px-6 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand-dark"
      >
        {cta}
      </button>
    </form>
  );
}
