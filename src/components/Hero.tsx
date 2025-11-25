import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Linkedin, ExternalLink } from "lucide-react";
import seoHero from "@/assets/seo-hero.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-dark opacity-90"></div>
      
      <div className="container relative z-10 px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-up">
            <Badge variant="outline" className="border-primary text-primary w-fit">
              SEO SPECIALIST
            </Badge>
            
            <div>
              <h1 className="text-5xl md:text-7xl font-bold mb-4">
                Juned Ansari —{" "}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  SEO Growth Expert
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Proven SEO specialist delivering measurable results with <span className="text-accent font-semibold">8.5M+ impressions</span> and <span className="text-primary font-semibold">$140K+ revenue</span> generated across multiple successful AI-powered platforms.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                asChild
              >
                <a href="mailto:junedansari.dev@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Get In Touch
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary/50 hover:border-primary hover:bg-primary/10"
                asChild
              >
                <a href="https://www.linkedin.com/in/juned-ansari-241573136/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-5 w-5" />
                  LinkedIn
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-1">
                <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  1.59M+
                </div>
                <div className="text-sm text-muted-foreground">Total Clicks</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  30M+
                </div>
                <div className="text-sm text-muted-foreground">Impressions</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  3+
                </div>
                <div className="text-sm text-muted-foreground">Major Projects</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl animate-pulse-glow"></div>
            <img 
              src={seoHero} 
              alt="SEO Analytics Dashboard" 
              className="relative rounded-2xl shadow-card border border-border/50 hover:shadow-glow transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
