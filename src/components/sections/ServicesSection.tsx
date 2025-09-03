import { CheckCircle } from "lucide-react";

export const ServicesSection = () => {
  const services = [
    {
      title: "Comprehensive Physical Design Services",
      description:
        "We provide RTL-to-GDSII physical design implementation for software and technology companies driving next-gen innovations. Our engineers have successfully contributed to projects at leading names like Google, Microsoft, Apple, Meta, AMD, Broadcom, and Qualcomm.",
      features: [
        "RTL-to-GDSII physical implementation and sign-off",
        "Floorplanning, placement, clock-tree synthesis, routing",
        "Static timing analysis (STA) and timing closure",
        "Power integrity, IR/EM drop analysis, and low-power design",
        "Tapeout support across advanced nodes (3nm, 5nm, 7nm, 14nm)",
      ],
    },
    {
      title: "Specialized Expertise in SoC & High-Speed Designs",
      description:
        "Our teams are experts at tackling large, multi-million gate SoCs for communication, storage, graphics, and AI workloads, ensuring reliability and scalability.",
      features: [
        "Block-level and hierarchical chip design",
        "Design for testability (DFT) and scan insertion",
        "Physical verification (DRC, LVS, ERC, Antenna checks)",
        "Advanced clock domain crossing and timing sign-off",
        "Custom flow/methodology development for complex projects",
      ],
    },
  ];

  return (
    <section id="services" className="py-24 bg-muted/45">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            What{" "}
            <span className="bg-accent-gradient bg-clip-text text-transparent">
              We Do
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive embedded software engineering services tailored to
            your technology needs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card-gradient border border-card-border rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <h3 className="text-2xl font-bold mb-4 hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-start text-sm leading-relaxed animate-fade-in"
                    style={{
                      animationDelay: `${index * 200 + featureIndex * 100}ms`,
                    }}
                  >
                    <CheckCircle className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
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
