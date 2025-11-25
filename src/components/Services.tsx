import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  TrendingUp, 
  FileText, 
  Link2, 
  BarChart, 
  Target,
  Code,
  Zap
} from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Technical SEO",
    description: "Core web vitals optimization, site architecture, crawlability improvements, and structured data implementation.",
    tags: ["Site Speed", "Schema Markup", "XML Sitemaps"],
  },
  {
    icon: Target,
    title: "Keyword Strategy",
    description: "Data-driven keyword research, competitive analysis, search intent mapping, and topical authority development.",
    tags: ["Intent Analysis", "Topic Clusters", "ROI Tracking"],
  },
  {
    icon: FileText,
    title: "Content Optimization",
    description: "SEO-optimized content creation, on-page optimization, entity-driven content strategy, and content gap analysis.",
    tags: ["Content Strategy", "Internal Linking", "E-E-A-T"],
  },
  {
    icon: Link2,
    title: "Link Building",
    description: "White-hat link acquisition strategies, digital PR campaigns, and strategic partnership development.",
    tags: ["Digital PR", "Guest Posting", "Resource Links"],
  },
  {
    icon: BarChart,
    title: "Analytics & Reporting",
    description: "Comprehensive performance tracking, data visualization, conversion optimization, and actionable insights.",
    tags: ["GSC", "GA4", "Revenue Tracking"],
  },
  {
    icon: Zap,
    title: "Growth Strategy",
    description: "Full-funnel SEO strategies designed to drive measurable revenue growth and sustainable organic traffic.",
    tags: ["Conversion Rate", "User Intent", "Scalability"],
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-20 px-4 bg-gradient-dark">
      <div className="container">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="border-primary text-primary">
            SEO SERVICES
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold">
            Comprehensive <span className="bg-gradient-primary bg-clip-text text-transparent">SEO Solutions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Full-spectrum SEO services designed to maximize organic visibility and drive sustainable business growth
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
