import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin, MapPin, Phone } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Let's Work <span className="bg-gradient-primary bg-clip-text text-transparent">Together</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Ready to drive organic growth for your business? Let's discuss how I can help achieve your SEO goals.
            </p>
          </div>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-card">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Get In Touch</h3>
                    <p className="text-muted-foreground mb-6">
                      I'm available for SEO consulting, project collaborations, and full-time opportunities.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <a 
                      href="mailto:juned060@gmail.com"
                      className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Email</div>
                        <div className="font-medium">juned060@gmail.com</div>
                      </div>
                    </a>

                    <a 
                      href="tel:+919558471858"
                      className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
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
                      className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <Linkedin className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">LinkedIn</div>
                        <div className="font-medium">Connect on LinkedIn</div>
                      </div>
                    </a>

                    <div className="flex items-center gap-3 text-foreground">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Location</div>
                        <div className="font-medium">Available Remotely</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-6 rounded-lg bg-gradient-primary">
                    <h4 className="text-xl font-bold text-primary-foreground mb-4">
                      Why Work With Me?
                    </h4>
                    <ul className="space-y-3 text-primary-foreground/90">
                      <li className="flex items-start gap-2">
                        <span className="text-primary-foreground">✓</span>
                        <span>Proven track record with measurable results</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary-foreground">✓</span>
                        <span>Data-driven approach to SEO strategy</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary-foreground">✓</span>
                        <span>Expertise in competitive AI/SaaS niches</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary-foreground">✓</span>
                        <span>Focus on revenue generation, not just rankings</span>
                      </li>
                    </ul>
                  </div>

                  <Button 
                    size="lg" 
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                    asChild
                  >
                    <a href="https://calendly.com/juned060" target="_blank" rel="noopener noreferrer">
                      Schedule a Consultation
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
