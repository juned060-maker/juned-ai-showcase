import { Heart, GraduationCap, Building2, ShoppingBag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const industries = [
  {
    icon: Heart,
    title: "Healthcare",
    description: "Medical practices, telehealth, and healthcare technology companies",
    projects: "15+ Projects",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Online courses, educational platforms, and academic institutions",
    projects: "12+ Projects",
  },
  {
    icon: Building2,
    title: "B2B Services",
    description: "Consulting, SaaS platforms, and professional services",
    projects: "20+ Projects",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    description: "Online retailers, marketplaces, and product-based businesses",
    projects: "18+ Projects",
  },
];

export const IndustryExpertise = () => {
  return (
    <section className="py-20 px-4">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <Badge variant="outline" className="text-accent border-accent/50">
            INDUSTRY EXPERTISE
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold">
            Specialized Industry Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Deep expertise across multiple industries with proven results in competitive markets
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry) => (
            <Card
              key={industry.title}
              className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader>
                <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <industry.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">{industry.title}</CardTitle>
                <CardDescription className="text-sm mt-2">
                  {industry.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="secondary" className="text-accent">
                  {industry.projects}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
