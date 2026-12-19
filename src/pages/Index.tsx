import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { CaseStudies } from "@/components/CaseStudies";
import { Metrics } from "@/components/Metrics";
import { IndustryExpertise } from "@/components/IndustryExpertise";
import { ResultsPerformance } from "@/components/ResultsPerformance";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Projects />
      <CaseStudies />
      <Metrics />
      <IndustryExpertise />
      <ResultsPerformance />
      <Services />
      <Contact />
      
      <footer className="py-8 px-4 border-t border-border/50">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2025 Juned Ansari. Digital Marketing Manager delivering measurable growth.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
