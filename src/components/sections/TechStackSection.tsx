import { Code, Settings, Monitor, Shield, BarChart, CheckCircle, Terminal, Database } from "lucide-react";

export const TechStackSection = () => {
  const techStacks = [
    {
      icon: Code,
      title: "EDA Tools",
      technologies: [
        "Synopsys ICC2",
        "Design Compiler",
        "PrimeTime",
        "Cadence Innovus",
        "Tempus, Genus, Mentor Calibre"
      ]
    },
    {
      icon: BarChart,
      title: "Analysis Tools",
      technologies: [
        "RedHawk-SC",
        "Voltus",
        "Pathmill",
        "Powermill",
        "GoldTime"
      ]
    },
    {
      icon: CheckCircle,
      title: "Verification",
      technologies: [
        "Conformal",
        "Formality",
        "Tempus",
        "JasperGold"
      ]
    },
    {
      icon: Terminal,
      title: "Scripting",
      technologies: [
        "TCL",
        "Perl",
        "Python",
        "Shell",
        "Make"
      ]
    }
  ];

  return (
    <section id="tech-stack" className="py-16 sm:py-20 lg:py-24 bg-muted/45">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Technology Stack & <span className="bg-accent-gradient bg-clip-text text-transparent">Tools</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive technology expertise across platforms, tools, and industry standards
          </p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {techStacks.map((stack, index) => (
            <div
              key={index}
              className="bg-card-gradient border border-card-border rounded-xl p-6 shadow-card hover:shadow-elegant transition-all duration-500 animate-fade-up group"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20 group-hover:bg-primary/20 transition-colors duration-300">
                  <stack.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-bold group-hover:text-accent transition-colors duration-300">
                  {stack.title}
                </h3>
              </div>

              <ul className="space-y-2">
                {stack.technologies.map((tech, techIndex) => (
                  <li
                    key={techIndex}
                    className="text-sm text-muted-foreground text-center leading-relaxed animate-fade-in"
                    style={{ animationDelay: `${(index * 150) + (techIndex * 50)}ms` }}
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};