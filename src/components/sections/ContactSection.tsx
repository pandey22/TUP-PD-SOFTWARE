import { Button } from "@/components/ui/enhanced-button";
import { Mail, ArrowRight, Rocket } from "lucide-react";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-hero-gradient/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-light/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          <div className="mb-8">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-primary/20">
              <Rocket className="w-10 h-10 text-accent" />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              Ready to Accelerate Your
              <span className="bg-accent-gradient bg-clip-text text-transparent"> Chip Design?</span>
            </h2>

            <p className="text-lg sm:text-xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed max-w-3xl mx-auto">
              Partner with TeamUP Tech to deliver reliable, optimized silicon for your next software and technology innovation. Our proven expertise in advanced physical design ensures faster time-to-market and first-pass success.
            </p>
          </div>

          <div className="bg-card-gradient border border-card-border rounded-2xl p-8 shadow-elegant max-w-2xl mx-auto animate-fade-up animation-delay-300">
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-4 p-4 bg-primary/5 rounded-lg border border-primary/10">
                <Mail className="w-6 h-6 text-accent" />
                <span className="text-lg font-medium">engage@teamuptech.com</span>
              </div>

            </div>
          </div>

          {/* Additional Info */}
          <div className="grid md:grid-cols-3 gap-8 mt-16 pt-8 border-t border-border/50">

          </div>
        </div>
      </div>
    </section>
  );
};