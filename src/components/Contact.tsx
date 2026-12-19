import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin, MapPin, Phone } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="relative overflow-hidden bg-muted/30 px-4 py-24 md:py-28">
      <div className="pointer-events-none absolute -right-32 top-12 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="container relative z-10 max-w-6xl">
        <div className="mb-14 max-w-3xl space-y-5">
          <h2 className="text-5xl font-bold tracking-tight md:text-7xl">
            Let's Work <span className="text-primary">Together</span>
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            Ready to drive organic growth for your business? Let's discuss how I can help achieve your SEO goals.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_0.85fr]">
          <Card className="rounded-2xl border-border/80 bg-card/70 shadow-card backdrop-blur-sm">
            <CardContent className="p-6 md:p-10">
              <div className="mb-8 border-b border-border/70 pb-6">
                <h3 className="mb-3 text-2xl font-bold md:text-3xl">Get In Touch</h3>
                <p className="text-muted-foreground">
                  I'm available for SEO consulting, project collaborations, and full-time opportunities.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href="mailto:juned060@gmail.com"
                  className="group flex items-center gap-3 rounded-xl border border-border/70 bg-background/50 p-4 transition-colors hover:border-primary/60"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-muted-foreground">Email</div>
                    <div className="truncate font-medium">juned060@gmail.com</div>
                  </div>
                </a>

                <a
                  href="tel:+919558471858"
                  className="group flex items-center gap-3 rounded-xl border border-border/70 bg-background/50 p-4 transition-colors hover:border-primary/60"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Phone</div>
                    <div className="font-medium">+91 95584 71858</div>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/juned-ansari-241573136/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-border/70 bg-background/50 p-4 transition-colors hover:border-accent/60"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 transition-colors group-hover:bg-accent/20">
                    <Linkedin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">LinkedIn</div>
                    <div className="font-medium">Connect on LinkedIn</div>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Location</div>
                    <div className="font-medium">Available Remotely</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="rounded-2xl border-border/80 bg-card/70 shadow-card backdrop-blur-sm">
              <CardContent className="p-6 md:p-8">
                <h4 className="mb-6 text-xl font-bold">Why Work With Me?</h4>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-primary">✓</span>
                    <span>Proven track record with measurable results</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-primary">✓</span>
                    <span>Data-driven approach to SEO strategy</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-primary">✓</span>
                    <span>Expertise in competitive AI/SaaS niches</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-primary">✓</span>
                    <span>Focus on revenue generation, not just rankings</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Button
              size="lg"
              className="h-14 w-full bg-primary text-primary-foreground hover:bg-primary/90"
              asChild
            >
              <a href="https://calendly.com/juned060" target="_blank" rel="noopener noreferrer">
                Schedule a Consultation
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
