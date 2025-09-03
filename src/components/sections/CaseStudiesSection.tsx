import { useState } from "react";
import { Button } from "@/components/ui/enhanced-button";
import { ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export const CaseStudiesSection = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<number | null>(null);

  const caseStudies = [
    {
      company: "Google",
      project: "Wireless SoC",
      description:
        "Delivered block-level and full-chip physical design implementation for Google’s wireless chip (4nm/5nm). Focused on floorplanning, STA, and timing convergence.",
      color: "text-red-400",
      problem:
        "Google’s wireless SoC project faced timing and power bottlenecks in advanced 5nm and 4nm nodes.",
      solution:
        "Implemented block-level RTL-to-GDSII, power analysis (PrimePower), floorplanning, and STA. Developed custom TCL automation to accelerate flow.",
      impact:
        "Achieved robust timing closure and power efficiency, enabling successful tapeout of critical wireless chips used in next-gen devices.",
      fullTechnologies:
        "Cadence Innovus, Synopsys PrimeTime, Genus, RedHawk",
    },
    {
      company: "Microsoft",
      project: "Quantum & CPU Projects",
      description:
        "Supported advanced 5nm CPU/Quantum computing projects with physical design implementation, STA, and sign-off verification.",
      color: "text-blue-400",
      problem:
        "Microsoft needed optimized CPU and quantum chip designs in 5nm with tight timing and power margins.",
      solution:
        "Delivered synthesis-to-GDSII flow, performed STA (PrimeTime), and implemented power-aware design with RedHawk.",
      impact:
        "Strengthened Microsoft’s position in advanced computing by ensuring reliable, power-optimized silicon.",
      fullTechnologies:
        "Synopsys Fusion Compiler, Cadence Innovus, PrimeTime, RedHawk",
    },
    {
      company: "Apple",
      project: "3nm SoC",
      description:
        "Contributed to Apple’s next-generation 3nm SoC with place & route, verification, and power analysis.",
      color: "text-green-400",
      problem:
        "Apple’s 3nm chip design demanded precise timing closure and IR/EM reliability across billions of transistors.",
      solution:
        "Performed block-level P&R, timing analysis, and EMIR verification; introduced ECOs for power and congestion fixes.",
      impact:
        "Helped deliver Apple’s high-performance 3nm SoC for flagship devices.",
      fullTechnologies:
        "Cadence Innovus, PrimeTime-SI, Voltus, Calibre",
    },
    {
      company: "Qualcomm",
      project: "5G Modem Subsystems",
      description:
        "Designed 7nm/14nm hard macro-IP blocks for Qualcomm’s 5G modem subsystems, ensuring performance and reliability.",
      color: "text-purple-400",
      problem:
        "Qualcomm’s modem IP required high-speed datapaths with strict performance, timing, and area requirements.",
      solution:
        "Developed floorplans, custom placement scripts, and conducted STA and verification for IP blocks.",
      impact:
        "Enabled faster development of Qualcomm’s 5G technology with reliable IP for large-scale integration.",
      fullTechnologies:
        "Cadence Innovus, PrimeTime, SI checks, Calibre",
    }

  ];

  const openCaseStudy = (index: number) => {
    setSelectedCaseStudy(index);
  };

  const closeCaseStudy = () => {
    setSelectedCaseStudy(null);
  };

  return (
    <section id="case-studies" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Case Studies &{" "}
            <span className="bg-accent-gradient bg-clip-text text-transparent">
              Outcomes Delivered
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world impact through innovative physical design solutions
          </p>
        </div>

        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-card-gradient border border-card-border rounded-2xl p-6 sm:p-8 shadow-card hover:shadow-elegant transition-all duration-500 animate-fade-up group"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-accent mb-1 truncate">
                  {study.company}
                </h3>
                <h4 className="text-base sm:text-lg font-semibold mb-3 text-foreground">
                  {study.project}
                </h4>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
                {study.description}
              </p>

              <div className="flex justify-left">
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4 px-10 py-5 bg-blue-600 text-white font-semibold rounded-lg shadow-md 
             transition-all duration-300 ease-in-out 
             hover:bg-blue-700 hover:shadow-[0_0_15px_rgba(37,99,235,0.8)] 
             active:scale-95"
                  onClick={() => openCaseStudy(index)}
                >
                  Read Full Case Study
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Case Study Dialog */}
        <Dialog open={selectedCaseStudy !== null} onOpenChange={closeCaseStudy}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card-gradient border border-card-border">
            {selectedCaseStudy !== null && (
              <>
                <DialogHeader className="border-b border-border/50">
                  <DialogTitle className="text-2xl font-bold text-accent mb-1">
                    {caseStudies[selectedCaseStudy]?.company}
                  </DialogTitle>
                  <DialogDescription className="text-lg font-semibold text-foreground">
                    {caseStudies[selectedCaseStudy]?.project}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">Problem</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {caseStudies[selectedCaseStudy]?.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">Solution</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {caseStudies[selectedCaseStudy]?.solution}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">Impact</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {caseStudies[selectedCaseStudy]?.impact}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">
                      Tools & Technologies
                    </h4>
                    <p className="text-muted-foreground">
                      {caseStudies[selectedCaseStudy]?.fullTechnologies}
                    </p>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};
