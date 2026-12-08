import { BrainCircuit, Sparkles } from "lucide-react";

export function TechVisual() {
  return (
    <div className="hero-visual" aria-label="Abstract artificial intelligence sculpture">
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="hero-image-frame">
        <img
          src="/images/ai-innovation-hero.png"
          alt="A luminous glass and chrome intelligence core with orbiting light trails"
          className="hero-image"
          width={1024}
          height={1280}
          fetchPriority="high"
        />
        <div className="hero-image-shade" aria-hidden="true" />
      </div>
      <div className="hero-float-card hero-float-top">
        <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <BrainCircuit className="size-4" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">Focus</span>
          <span className="mt-0.5 block text-sm font-semibold text-foreground">Applied intelligence</span>
        </span>
      </div>
      <div className="hero-float-card hero-float-bottom">
        <Sparkles className="size-5 text-primary" aria-hidden="true" />
        <span className="text-sm font-medium text-foreground">Human insight. Machine intelligence.</span>
      </div>
      <span className="hero-visual-index" aria-hidden="true">AI / 01</span>
    </div>
  );
}
