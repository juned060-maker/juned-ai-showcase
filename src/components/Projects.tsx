import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, TrendingUp, Users, DollarSign } from "lucide-react";
import assignmentGptImg from "@/assets/project-assignmentgpt.png";
import bypassAiImg from "@/assets/project-bypassai.png";
import findMyAiToolImg from "@/assets/project-findmyaitool.png";

const projects = [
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
            Portfolio of high-performing AI-powered platforms with documented SEO success and revenue generation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="group overflow-hidden border-border/50 hover:border-primary/50 hover:shadow-card transition-all duration-500 bg-card/50 backdrop-blur-sm"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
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

                <div className="grid grid-cols-3 gap-4 py-4 border-y border-border/50">
                  {project.metrics.map((metric, idx) => (
                    <div key={idx} className="text-center space-y-1">
                      <metric.icon className="h-5 w-5 mx-auto text-primary mb-1" />
                      <div className="text-lg font-bold text-foreground">{metric.value}</div>
                      <div className="text-xs text-muted-foreground">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <ul className="space-y-2">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start">
                      <span className="text-accent mr-2">✓</span>
                      {highlight}
                    </li>
                  ))}
                </ul>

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
