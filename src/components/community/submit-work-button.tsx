"use client";

import { Camera } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

/**
 * "Submit Your Work" CTA. With no backend it confirms locally; wire to the
 * community submissions API later inside `handleClick`.
 */
export function SubmitWorkButton({ className }: { className?: string }) {
  const handleClick = () => {
    // TODO: backend — open submission flow / POST to /community/submissions.
    toast.success("Submissions are open!", {
      description: "We'll email you a link to upload your work shortly.",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded border border-foreground/80 px-6 py-2.5 text-xs font-semibold uppercase tracking-wide text-foreground transition-all hover:bg-foreground hover:text-background active:scale-[0.98]",
        className,
      )}
    >
      <Camera className="size-4" />
      Submit Your Work
    </button>
  );
}
