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
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="container flex flex-wrap items-center justify-between gap-4 py-4">
          <a href="#about" className="text-lg font-bold tracking-tight text-foreground">
            Juned Ansari
          </a>
          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a href="#about" className="text-muted-foreground transition-colors hover:text-foreground">About</a>
            <a href="#projects" className="text-muted-foreground transition-colors hover:text-foreground">Projects</a>
            <a href="#services" className="text-muted-foreground transition-colors hover:text-foreground">Services</a>
            <a href="#contact" className="text-muted-foreground transition-colors hover:text-foreground">Contact</a>
            <a
              href="#contact"
              className="rounded-md border border-accent px-4 py-2 font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Hire Me
            </a>
          </nav>
        </div>
      </header>

      <Hero />
      <Projects />
      <CaseStudies />
      <Metrics />
      <IndustryExpertise />
      <ResultsPerformance />
      <Services />
      <Contact />
      
      <footer className="border-t border-border/70 px-4 py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2025 Juned Ansari. Digital Marketing Manager delivering measurable growth.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
