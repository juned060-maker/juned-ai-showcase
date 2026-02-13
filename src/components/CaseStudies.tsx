import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Target, BarChart3, ArrowUpRight } from "lucide-react";

const caseStudies = [
  {
    title: "AssignmentGPT.AI",
    subtitle: "AI Homework Platform",
    challenge: "New AI platform struggling to gain organic visibility in a highly competitive education technology market.",
    strategy: "Implemented comprehensive keyword research targeting long-tail educational queries, optimized site architecture, and built high-authority backlinks from education domains.",
    results: [
      { label: "Organic Clicks", value: "637K", growth: "+320%" },
      { label: "Impressions", value: "11.2M", growth: "+450%" },
      { label: "Revenue Generated", value: "$71K+", growth: "+280%" },
    ],
    timeline: "12 months",
    keyTactics: ["Technical SEO audit & fixes", "Content cluster strategy", "Link building campaign", "Conversion rate optimization"],
  },
  {
    title: "BypassAI.io",
    subtitle: "AI Content Humanizer",
    challenge: "Entering a saturated AI tools market with established competitors dominating search results for core keywords.",
    strategy: "Focused on competitor gap analysis, aggressive content marketing, and strategic internal linking to build topical authority rapidly.",
    results: [
      { label: "Organic Clicks", value: "502K", growth: "+380%" },
      { label: "Impressions", value: "10.8M", growth: "+520%" },
      { label: "Revenue Generated", value: "$40K+", growth: "+350%" },
    ],
    timeline: "10 months",
    keyTactics: ["Competitor analysis & gap targeting", "Programmatic SEO pages", "Schema markup implementation", "Page speed optimization"],
  },
  {
    title: "FindMyAITool.com",
    subtitle: "AI Tools Directory",
    challenge: "Building organic authority for a directory site in a rapidly evolving AI tools landscape with constant new entries.",
    strategy: "Created a scalable SEO framework for directory listings, implemented dynamic meta tags, and leveraged user-generated content for freshness signals.",
    results: [
      { label: "Organic Clicks", value: "452K", growth: "+290%" },
      { label: "Impressions", value: "8.39M", growth: "+410%" },
      { label: "Revenue Generated", value: "$6.3K+", growth: "+200%" },
    ],
    timeline: "8 months",
    keyTactics: ["Scalable directory SEO", "Dynamic meta optimization", "Category page targeting", "Internal linking structure"],
  },
];

export const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-20 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="border-accent text-accent">
            CASE STUDIES
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold">
            In-Depth <span className="bg-gradient-primary bg-clip-text text-transparent">Success Stories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Detailed breakdowns of how strategic SEO drove massive organic growth and revenue
          </p>
        </div>

        <div className="space-y-12">
          {caseStudies.map((study, index) => (
            <Card
              key={index}
              className="overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-500 bg-card/50 backdrop-blur-sm"
            >
              <CardContent className="p-0">
                <div className="grid md:grid-cols-[1fr_1.2fr] gap-0">
                  {/* Left: Info */}
                  <div className="p-8 space-y-6 border-r border-border/30">
                    <div>
                      <p className="text-sm text-accent font-medium mb-1">{study.subtitle}</p>
                      <h3 className="text-2xl md:text-3xl font-bold">{study.title}</h3>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-1">
                          <Target className="w-4 h-4" /> Challenge
                        </div>
                        <p className="text-sm text-muted-foreground">{study.challenge}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-1">
                          <BarChart3 className="w-4 h-4" /> Strategy
                        </div>
                        <p className="text-sm text-muted-foreground">{study.strategy}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Key Tactics</p>
                      <div className="flex flex-wrap gap-2">
                        {study.keyTactics.map((tactic, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {tactic}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="font-medium">Timeline:</span>
                      <Badge variant="outline">{study.timeline}</Badge>
                    </div>
                  </div>

                  {/* Right: Results */}
                  <div className="p-8 flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-6 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-accent" /> Results Achieved
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {study.results.map((result, idx) => (
                        <div
                          key={idx}
                          className="text-center p-5 rounded-xl bg-muted/50 border border-border/50 hover:border-primary/30 transition-colors"
                        >
                          <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                            {result.value}
                          </div>
                          <div className="text-sm text-muted-foreground mb-2">{result.label}</div>
                          <div className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                            <ArrowUpRight className="w-3 h-3" />
                            {result.growth}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
