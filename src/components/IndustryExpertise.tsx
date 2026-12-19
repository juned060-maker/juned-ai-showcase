import { GraduationCap, Building2, BriefcaseBusiness, ShoppingBag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const industries = [
  {
    icon: GraduationCap,
    title: "AI & Education",
    description: "AI homework, content tools, AI directories, and education-focused platforms",
    projects: "3 Projects",
  },
  {
    icon: Building2,
    title: "Company Formation",
    description: "International, European, Dubai, and ready-made company formation services",
    projects: "5 Projects",
  },
  {
    icon: BriefcaseBusiness,
    title: "Accounting & B2B",
    description: "Accounting, tax advisory, practice sales, consulting, and professional services",
    projects: "2 Projects",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce & Amazon",
    description: "AI marketplaces, online retail, product listings, and Amazon Seller Central",
    projects: "18+ Products",
  },
];

export const IndustryExpertise = () => {
  return (
    <section className="px-4 py-24 md:py-28">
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
