import { MousePointerClick, Eye, Target, ShoppingBag, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const metrics = [
  {
    icon: MousePointerClick,
    value: "≈1.61M",
    title: "Reported Organic Clicks",
    description: "Approximate combined Google Search Console clicks across portfolio properties",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Eye,
    value: "≈36.2M",
    title: "Reported Search Impressions",
    description: "Approximate combined Google Search Console impressions across portfolio properties",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Target,
    value: "324",
    title: "Google Ads Conversions",
    description: "Conversions shown across the three supplied Ads reports",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: ShoppingBag,
    value: "18",
    title: "Amazon Products Managed",
    description: "Products managed through Amazon Seller Central",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Zap,
    value: "4,559",
    title: "Latest Analytics Key Events",
    description: "Merged across 7 supplied website Analytics reports",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
];

export const ResultsPerformance = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <Badge variant="outline" className="text-green-500 border-green-500/50">
            PROVEN RESULTS
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold">
            Selected Results & Performance
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Approximate organic totals combine reported Search Console results across sites. Latest Analytics key events merge 7 supplied website reports; Generative AI, Google Ads, and Amazon are shown separately.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {metrics.map((metric) => (
            <Card
              key={metric.title}
              className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="pt-8 pb-6 space-y-4">
                <div className={`mx-auto mb-4 w-16 h-16 rounded-full ${metric.bgColor} flex items-center justify-center`}>
                  <metric.icon className={`w-8 h-8 ${metric.color}`} />
                </div>
                <div className={`text-4xl font-bold ${metric.color}`}>
                  {metric.value}
                </div>
                <h3 className="text-xl font-semibold">
                  {metric.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {metric.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
