import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import metrics1 from "@/assets/metrics-screenshot-1.png";
import metrics2 from "@/assets/metrics-screenshot-2.png";
import metrics3 from "@/assets/metrics-screenshot-3.png";
import metrics4 from "@/assets/metrics-screenshot-4.png";
import metrics5 from "@/assets/metrics-screenshot-5.png";
import metrics6 from "@/assets/metrics-screenshot-6.png";
import metrics7 from "@/assets/metrics-screenshot-7.png";
import metrics8 from "@/assets/metrics-screenshot-8.png";
import metrics9 from "@/assets/metrics-screenshot-9.png";
import metrics10 from "@/assets/metrics-screenshot-10.png";

const metricsData = [
  {
    title: "Google Search Console",
    screenshots: [metrics2, metrics5, metrics8],
  },
  {
    title: "Google Analytics",
    screenshots: [metrics1, metrics3, metrics4, metrics6, metrics7],
  },
  {
    title: "Revenue Data",
    screenshots: [metrics9, metrics10],
  },
];

export const Metrics = () => {
  return (
    <section id="metrics" className="py-20 px-4 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="border-accent text-accent">
            DATA-DRIVEN RESULTS
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold">
            Performance <span className="bg-gradient-primary bg-clip-text text-transparent">Metrics</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real data from Google Search Console, Analytics, and payment platforms showcasing measurable success
          </p>
        </div>

        <Tabs defaultValue="search-console" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="search-console">Search Console</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
          </TabsList>

          <TabsContent value="search-console" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {metricsData[0].screenshots.map((screenshot, index) => (
                <Card key={index} className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-0">
                    <img 
                      src={screenshot} 
                      alt={`Google Search Console metrics ${index + 1}`}
                      className="w-full h-auto object-contain"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {metricsData[1].screenshots.map((screenshot, index) => (
                <Card key={index} className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-0">
                    <img 
                      src={screenshot} 
                      alt={`Google Analytics metrics ${index + 1}`}
                      className="w-full h-auto object-contain"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {metricsData[2].screenshots.map((screenshot, index) => (
                <Card key={index} className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-0">
                    <img 
                      src={screenshot} 
                      alt={`Revenue data ${index + 1}`}
                      className="w-full h-auto object-contain"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
