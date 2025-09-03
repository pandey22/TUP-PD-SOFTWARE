import {
  Clock,
  Workflow,
  Puzzle,
  Cpu,
  Activity,
  Bug,
  CheckCircle
} from "lucide-react";

export const ExpertiseSection = () => {
  const expertiseAreas = [
    {
    icon: Cpu,
    title: "Advanced node design",
    description: "Experience in 3nm, 5nm, 7nm, 14nm physical design."
  },
  {
    icon: Workflow,
    title: "Full RTL-to-GDSII flow",
    description: "Synthesis, PnR, STA, ECO, sign-off verification."
  },
  {
    icon: Puzzle,
    title: "SoC & IP integration",
    description: "CPUs, GPUs, SerDes, Modems, and custom ASICs."
  },
  {
    icon: Activity,
    title: "Power & timing closure",
    description: "Multi-corner, multi-mode optimization."
  },
  {
    icon: Bug,
    title: "Design for test & low power",
    description: "UPF, MBIST, scan chains, power-aware flows."
  },
  {
    icon: CheckCircle,
    title: "Physical verification & tapeout",
    description: "DRC, LVS, IR/EM analysis, yield improvements."
  }
  ];

  return (
    <section id="expertise" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Areas of Our <span className="bg-accent-gradient bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Specialized engineering capabilities across critical technology domains
          </p>
        </div>

        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {expertiseAreas.map((area, index) => (
            <div
              key={index}
              className="bg-card-gradient border border-card-border rounded-xl p-6 shadow-card hover:shadow-elegant hover:border-primary-light/30 transition-all duration-500 animate-fade-up group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors duration-300 flex-shrink-0">
                  <area.icon className="w-6 h-6 text-accent" />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors duration-300">
                    {area.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {area.description}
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