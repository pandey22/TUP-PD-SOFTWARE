import { Code, Cpu, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroBg} 
          alt="Embedded software engineering background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-hero-gradient/20" />
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-fade-in opacity-20">
        <Code className="w-8 h-8 text-accent" />
      </div>
      <div className="absolute top-32 right-20 animate-fade-in opacity-20 animation-delay-300">
        <Cpu className="w-6 h-6 text-primary-lighter" />
      </div>
      <div className="absolute bottom-32 left-20 animate-fade-in opacity-20 animation-delay-500">
        <Zap className="w-7 h-7 text-accent" />
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center flex items-center min-h-screen">
        <div className="max-w-4xl mx-auto animate-fade-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Advanced {" "}
            <span className="bg-accent-gradient bg-clip-text text-transparent">
              Physical Design Engineering 
            </span>{" "}
            for Next-Gen Technology
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Our physical engineers deliver end-to-end implementation from RTL-to-GDSII, ensuring optimized performance, power, and area (PPA) for complex SoCs, CPUs, GPUs, and AI accelerators in cutting-edge software and technology solutions.
          </p>
        </div>
      </div>
    </section>
  );
};