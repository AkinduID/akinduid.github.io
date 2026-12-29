"use client";
import { cn } from "@/lib/utils";

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}) => {
  return (
    <div
      className={cn(
        "relative isolate flex min-h-screen flex-col bg-[var(--op-bg)]",
        className
      )}
      {...props}
    >
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={cn(
            "aurora-background-layer absolute -inset-[10px] [background-image:var(--white-gradient),var(--aurora)] [background-size:300%,_200%] [background-position:50%_50%,50%_50%] opacity-60 dark:opacity-95 blur-[10px] will-change-[background-position] after:absolute after:inset-0 after:[background-image:var(--white-gradient),var(--aurora)] after:[background-size:200%,_100%] after:[background-attachment:fixed] after:content-[''] dark:[background-image:var(--dark-gradient),var(--aurora)] after:dark:[background-image:var(--dark-gradient),var(--aurora)] dark:after:mix-blend-difference",
            showRadialGradient &&
              "[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,transparent_70%)]"
          )}
          style={{
            "--aurora":
              "repeating-linear-gradient(100deg,var(--op-glow) 0%,var(--op-glow-soft) 2.5%,var(--op-glow-mid) 5%,var(--op-glow-soft) 7.5%,var(--op-glow) 10%)",
            "--dark-gradient":
              "repeating-linear-gradient(100deg,var(--op-bg) 0%,var(--op-bg) 7%,transparent 10%,transparent 12%,var(--op-bg) 16%)",
            "--white-gradient":
              "repeating-linear-gradient(100deg,var(--op-bg) 0%,var(--op-bg) 7%,transparent 10%,transparent 12%,var(--op-bg) 16%)",
          }}
        />
      </div>
      <div className="relative z-10 flex min-h-screen flex-col">{children}</div>
    </div>
  );
};
