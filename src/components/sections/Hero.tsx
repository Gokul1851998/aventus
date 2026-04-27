// src/components/sections/Hero.tsx
import { Button } from "../ui/Button";

interface HeroProps {
  title: string;
  subtitle: string;
  primaryCta?: string;
  secondaryCta?: string;
}

const Hero = ({ title, subtitle, primaryCta, secondaryCta }: HeroProps) => {
  return (
    <section 
      className="relative overflow-hidden py-32 sm:py-40 lg:py-8 flex items-center justify-center flex-col text-center px-6"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      {/* Decorative background glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] blur-[120px] rounded-full opacity-30 pointer-events-none"
        style={{ background: 'linear-gradient(to right, var(--color-primary), var(--color-secondary))' }}
      />
      
      <div className="relative z-10 max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <h1 
          className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight"
          style={{ color: 'var(--color-text)' }}
        >
          {title}
        </h1>
        <p 
          className="text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed"
          style={{ color: 'var(--color-muted)' }}
        >
          {subtitle}
        </p>
        
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            {primaryCta && <Button label={primaryCta} variant="primary" className="w-full sm:w-auto text-lg shadow-xl" />}
            {secondaryCta && <Button label={secondaryCta} variant="secondary" className="w-full sm:w-auto text-lg" />}
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;