import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Linkedin, ExternalLink } from "lucide-react";
import seoHero from "@/assets/seo-hero.jpg";

export const Hero = () => {
  return (
    <section id="about" className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden px-4 py-16 md:py-24">
      <div className="absolute inset-0 bg-gradient-dark opacity-90"></div>
      
      <div className="container relative z-10 max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 xl:gap-16">
          <div className="space-y-8 animate-slide-up">
            <Badge variant="outline" className="border-primary text-primary w-fit">
              DIGITAL MARKETING MANAGER
            </Badge>
            
            <div>
              <h1 className="mb-4 text-5xl font-bold md:text-6xl">
                Juned Ansari —{" "}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Digital Marketing Manager
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Digital marketing leader with an SEO executive background, delivering measurable growth across organic search, Google Ads, analytics, generative AI visibility, and Amazon. Reported portfolio results include approximately <span className="text-accent font-semibold">36.2M search impressions</span> and <span className="text-primary font-semibold">$120K+ revenue</span>, alongside recent paid media and marketplace results.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                asChild
              >
                <a href="mailto:juned060@gmail.com">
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
              <div className="space-y-1">
                <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  ≈1.61M
                </div>
                <div className="text-sm text-muted-foreground">Reported Organic Clicks</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  ≈36.2M
                </div>
                <div className="text-sm text-muted-foreground">Reported Search Impressions</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  324
                </div>
                <div className="text-sm text-muted-foreground">Google Ads Conversions*</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  18
                </div>
                <div className="text-sm text-muted-foreground">Amazon Products Managed</div>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Organic totals combine reported Search Console data across portfolio sites; Google Ads conversions and Amazon products are separate metrics. *Conversions total the three supplied Google Ads reports.</p>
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
