import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  FileText,
  BarChart,
  Target,
  ShoppingBag,
  Zap,
} from "lucide-react";

const services = [
  {
    icon: Search,
    title: "SEO & Organic Growth",
    description: "Technical and on-page SEO that improves discoverability, strengthens topical authority, and attracts qualified organic traffic.",
    tags: ["Technical SEO", "Search Console", "Organic Visibility"],
  },
  {
    icon: Target,
    title: "Paid Media & Google Ads",
    description: "Search campaign planning and optimization focused on reaching high-intent audiences and measuring conversion outcomes.",
    tags: ["Campaign Strategy", "Audience Intent", "Conversions"],
  },
  {
    icon: FileText,
    title: "Content & AI Search Visibility",
    description: "Search-led content strategy that builds topical relevance and helps brands surface across traditional and generative search experiences.",
    tags: ["Content Strategy", "Topic Clusters", "AI Visibility"],
  },
  {
    icon: ShoppingBag,
    title: "E-commerce & Amazon",
    description: "Marketplace growth support spanning product listing optimization, catalog management, and performance monitoring.",
    tags: ["Listing Optimization", "Catalog Growth", "Amazon"],
  },
  {
    icon: BarChart,
    title: "Analytics & Measurement",
    description: "Connect channel performance to business outcomes with reliable tracking, key-event analysis, and actionable reporting.",
    tags: ["GA4", "Key Events", "Performance Reporting"],
  },
  {
    icon: Zap,
    title: "Full-Funnel Growth Strategy",
    description: "Align organic, paid, content, and marketplace activity around audience needs, conversion goals, and sustainable business growth.",
    tags: ["Channel Planning", "Conversion Focus", "Scalable Growth"],
  },
];

export const Services = () => {
  return (
    <section id="services" className="bg-gradient-dark px-4 py-24 md:py-28">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="border-primary text-primary">
            DIGITAL MARKETING SERVICES
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold">
            Comprehensive <span className="bg-gradient-primary bg-clip-text text-transparent">Digital Marketing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Integrated strategies across search, paid media, content, marketplaces, and analytics to drive measurable business growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="group border-border/50 hover:border-primary/50 hover:shadow-card transition-all duration-500 bg-card/50 backdrop-blur-sm"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <service.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {service.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
