import { cn } from "@/lib/utils";

/** Editorial max-width container with responsive horizontal margins. */
export function Container({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1280px] px-5 md:px-10 lg:px-16",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
