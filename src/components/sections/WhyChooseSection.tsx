import { Cpu, Handshake, Workflow, ShieldCheck, RefreshCcw, Layers, CheckCircle } from "lucide-react";

export const WhyChooseSection = () => {
  const reasons = [
    {
    icon: Handshake,
    title: "Proven Expertise",
    description: "Proven expertise with top-tier companies (Google, Microsoft, Apple, Qualcomm, Broadcom, AMD, Intel)."
  },
  {
    icon: Cpu,
    title: "Cutting-edge Node Specialists",
    description: "Specialists in cutting-edge nodes (3nm–14nm) and large-scale SoCs."
  },
  {
    icon: Workflow,
    title: "End-to-end Delivery",
    description: "From block-level to chip-level tapeouts."
  },
  {
    icon: ShieldCheck,
    title: "Reliability & Optimization",
    description: "Strong focus on reliability, timing closure, and power optimization."
  }
  ];

  return (
    <section id="why-choose" className="py-16 sm:py-20 lg:py-24 bg-muted/45">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Why Choose <span className="bg-accent-gradient bg-clip-text text-transparent">Teamup Tech?</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            The competitive advantages that set us apart in delievering physical design excellence
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-card-gradient border border-card-border rounded-xl p-6 shadow-card hover:shadow-elegant hover:border-primary-light/30 transition-all duration-500 animate-fade-up group"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors duration-300 flex-shrink-0">
                  <reason.icon className="w-8 h-8 text-accent" />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};