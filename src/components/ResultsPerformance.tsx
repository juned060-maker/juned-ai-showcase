import { MousePointerClick, Eye, TrendingUp, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const metrics = [
  {
    icon: MousePointerClick,
    value: "130K+",
    title: "Total Clicks",
    description: "Organic clicks generated across all client projects",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Eye,
    value: "524K+",
    title: "Total Impressions",
    description: "Search impressions driving brand visibility",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: TrendingUp,
    value: "24.8%",
    title: "Average CTR",
    description: "Click-through rate across optimized pages",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: Target,
    value: "4.6",
    title: "Average Position",
    description: "Mean ranking position for target keywords",
    color: "text-primary",
    bgColor: "bg-primary/10",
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
            Data-driven outcomes from 3.5+ years of strategic SEO implementations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
