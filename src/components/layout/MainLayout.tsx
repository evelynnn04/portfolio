import type { ReactNode } from "react";

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-bg-main text-text-primary selection:bg-accent-primary selection:text-bg-main relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Glowing Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-secondary/20 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[30%] h-[30%] bg-accent-primary/20 rounded-full blur-[100px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[40%] bg-accent-tertiary/10 rounded-full blur-[150px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '4s' }} />

      <main className="mx-auto max-w-5xl px-6 py-16 md:py-24 flex flex-col gap-24 md:gap-40 relative z-10">
        {children}
      </main>
    </div>
  );
}
