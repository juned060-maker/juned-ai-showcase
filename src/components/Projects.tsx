import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, TrendingUp, Users, DollarSign, Target, BarChart3, Building2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import assignmentGptImg from "@/assets/project-assignmentgpt.png";
import bypassAiImg from "@/assets/project-bypassai.png";
import findMyAiToolImg from "@/assets/project-findmyaitool.png";
import startMyBusinessImg from "@/assets/project-startmybusiness.png";
import openEuropeanCompanyImg from "@/assets/project-openaeuropeancompany.png";
import readymadeCompaniesImg from "@/assets/project-readymadecompanies.png";
import uciLtdImg from "@/assets/project-uci-ltd.png";
import openDubaiCompanyImg from "@/assets/project-openadubaicompany.png";
import sellPracticeImg from "@/assets/metrics-sellpractice-search-console.png";
import pearlAccountantsImg from "@/assets/metrics-pearlaccountants-search-console.png";

type Project = {
  title: string;
  url: string;
  description: string;
  image?: string;
  evidence?: string;
  metrics: { icon: LucideIcon; label: string; value: string }[];
  highlights: string[];
};

const projects: Project[] = [
  {
    title: "AssignmentGPT.AI",
    url: "http://assignmentgpt.ai/",
    description: "AI-powered homework assistance platform achieving exceptional organic growth through strategic SEO implementation.",
    image: assignmentGptImg,
    metrics: [
      { icon: TrendingUp, label: "Clicks", value: "637K" },
      { icon: Users, label: "Impressions", value: "11.2M" },
      { icon: DollarSign, label: "Revenue", value: "$71K+" },
    ],
    highlights: [
      "1.2M+ organic sessions",
      "5.7% average CTR",
      "24.4 average position",
    ],
  },
  {
    title: "BypassAI.io",
    url: "https://bypassai.io/",
    description: "AI content humanization tool with explosive organic traffic growth and strong conversion metrics.",
    image: bypassAiImg,
    metrics: [
      { icon: TrendingUp, label: "Clicks", value: "502K" },
      { icon: Users, label: "Impressions", value: "10.8M" },
      { icon: DollarSign, label: "Revenue", value: "$40K+" },
    ],
    highlights: [
      "1.5M+ total sessions",
      "4.7% average CTR",
      "15.8 average position",
    ],
  },
  {
    title: "FindMyAITool.com",
    url: "https://findmyaitool.com/",
    description: "Comprehensive AI tools directory platform ranking for 8.39M impressions with proven monetization.",
    image: findMyAiToolImg,
    metrics: [
      { icon: TrendingUp, label: "Clicks", value: "452K" },
      { icon: Users, label: "Impressions", value: "8.39M" },
      { icon: DollarSign, label: "Revenue", value: "$6.3K+" },
    ],
    highlights: [
      "652K+ total sessions",
      "5.4% average CTR",
      "22.5 average position",
    ],
  },
  {
    title: "StartMyBusiness.com",
    url: "https://startmybusiness.com/",
    image: startMyBusinessImg,
    description: "Business launch platform offering pitch decks, business plans, startup tools, and resources for building, launching, and growing a company.",
    evidence: "Google Search Console · Mar 1–Dec 19, 2026",
    metrics: [
      { icon: TrendingUp, label: "Clicks", value: "1.9K" },
      { icon: Users, label: "Impressions", value: "913K" },
      { icon: Target, label: "Avg. CTR", value: "0.2%" },
      { icon: BarChart3, label: "Avg. Position", value: "23.8" },
    ],
    highlights: [],
  },
  {
    title: "Open a European Company",
    url: "https://www.openaeuropeancompany.com/",
    image: openEuropeanCompanyImg,
    description: "European company formation services covering multi-jurisdictional incorporation, group structures, accounting, tax, EU trade, and business compliance.",
    evidence: "Google Search Console · Mar 1–Dec 19, 2026",
    metrics: [
      { icon: TrendingUp, label: "Clicks", value: "4.42K" },
      { icon: Users, label: "Impressions", value: "2.62M" },
      { icon: Target, label: "Avg. CTR", value: "0.2%" },
      { icon: BarChart3, label: "Avg. Position", value: "17.5" },
    ],
    highlights: [],
  },
  {
    title: "Readymade Companies Worldwide",
    url: "https://www.readymadecompaniesworldwide.com/",
    image: readymadeCompaniesImg,
    description: "Ready-made and shelf company marketplace helping entrepreneurs launch quickly with established company listings and international acquisition support.",
    evidence: "Google Search Console · Mar 1–Dec 19, 2026",
    metrics: [
      { icon: TrendingUp, label: "Clicks", value: "3.72K" },
      { icon: Users, label: "Impressions", value: "365K" },
      { icon: Target, label: "Avg. CTR", value: "1%" },
      { icon: BarChart3, label: "Avg. Position", value: "14.4" },
    ],
    highlights: [],
  },
  {
    title: "SellPractice.co.uk",
    url: "https://sellpractice.co.uk/",
    description: "UK specialist platform helping professional practice owners sell their businesses through valuation, buyer matching, and confidential sales support.",
    image: sellPracticeImg,
    evidence: "Google Search Console · Mar 1–Dec 19, 2026",
    metrics: [
      { icon: TrendingUp, label: "Clicks", value: "721" },
      { icon: Users, label: "Impressions", value: "49.9K" },
      { icon: Target, label: "Avg. CTR", value: "1.4%" },
      { icon: BarChart3, label: "Avg. Position", value: "18.1" },
    ],
    highlights: [],
  },
  {
    title: "Pearl Accountants",
    url: "https://www.pearlaccountants.com/",
    description: "Accounting and tax advisory website helping businesses and individuals with accounting, tax planning, bookkeeping, payroll, and financial compliance.",
    image: pearlAccountantsImg,
    evidence: "Google Search Console · Mar 1–Dec 19, 2026",
    metrics: [
      { icon: TrendingUp, label: "Clicks", value: "3.31K" },
      { icon: Users, label: "Impressions", value: "1.18M" },
      { icon: Target, label: "Avg. CTR", value: "0.3%" },
      { icon: BarChart3, label: "Avg. Position", value: "23" },
    ],
    highlights: [],
  },
  {
    title: "UCI Ltd.",
    url: "https://www.uci-ltd.com/",
    image: uciLtdImg,
    description: "International company formation services for global businesses, providing expert support across incorporation, compliance, tax, and cross-border expansion.",
    evidence: "Google Search Console · Mar 1–Dec 19, 2026",
    metrics: [
      { icon: TrendingUp, label: "Clicks", value: "1.23K" },
      { icon: Users, label: "Impressions", value: "548K" },
      { icon: Target, label: "Avg. CTR", value: "0.2%" },
      { icon: BarChart3, label: "Avg. Position", value: "18.1" },
    ],
    highlights: [],
  },
  {
    title: "Open a Dubai Company",
    url: "https://www.openadubaicompany.com/",
    image: openDubaiCompanyImg,
    description: "Dubai business setup advisory for mainland and free-zone company formation, guiding startups and international businesses through the full incorporation process.",
    evidence: "Google Search Console · Mar 1–Dec 19, 2026",
    metrics: [
      { icon: TrendingUp, label: "Clicks", value: "211" },
      { icon: Users, label: "Impressions", value: "170K" },
      { icon: Target, label: "Avg. CTR", value: "0.1%" },
      { icon: BarChart3, label: "Avg. Position", value: "38.9" },
    ],
    highlights: [],
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="container">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="border-accent text-accent">
            PROVEN RESULTS
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="bg-gradient-primary bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A selection of websites with SEO results and client-ready performance evidence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.url}
              className="group overflow-hidden border-border/50 hover:border-primary/50 hover:shadow-card transition-all duration-500 bg-card/50 backdrop-blur-sm"
            >
              <div className="relative h-48 overflow-hidden">
                {project.image ? (
                  <>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                  </>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary/15 via-background to-accent/15">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                      <Building2 className="h-7 w-7 text-primary" aria-hidden="true" />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-semibold tracking-[0.2em] text-accent">SEO PROJECT</p>
                      <p className="mt-1 text-sm text-muted-foreground">{new URL(project.url).hostname.replace(/^www\./, "")}</p>
                    </div>
                  </div>
                )}
              </div>
              
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {project.description}
                  </p>
                </div>

                <div className={`grid ${project.metrics.length > 3 ? "grid-cols-2" : "grid-cols-3"} gap-4 py-4 border-y border-border/50`}>
                  {project.metrics.map((metric, idx) => (
                    <div key={idx} className="text-center space-y-1">
                      <metric.icon className="h-5 w-5 mx-auto text-primary mb-1" />
                      <div className="text-lg font-bold text-foreground">{metric.value}</div>
                      <div className="text-xs text-muted-foreground">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {project.evidence && (
                  <p className="text-xs text-muted-foreground">{project.evidence}</p>
                )}

                {project.highlights.length > 0 && (
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start">
                        <span className="text-accent mr-2">✓</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}

                <Button 
                  variant="outline" 
                  className="w-full border-primary/50 hover:bg-primary/10 hover:border-primary"
                  asChild
                >
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    View Project
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
