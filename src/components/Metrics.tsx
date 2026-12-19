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
import startBusinessSearchConsole from "@/assets/metrics-startmybusiness-search-console.png";
import startBusinessAnalytics from "@/assets/metrics-startmybusiness-analytics.png";
import europeanCompanySearchConsole from "@/assets/metrics-openaeuropean-search-console.png";
import europeanCompanyAnalytics from "@/assets/metrics-openaeuropean-analytics.png";
import readymadeCompaniesSearchConsole from "@/assets/metrics-readymadecompanies-search-console.png";
import readymadeCompaniesAnalytics from "@/assets/metrics-readymadecompanies-analytics.png";
import uciSearchConsole from "@/assets/metrics-uci-search-console.png";
import uciAnalytics from "@/assets/metrics-uci-analytics.png";
import dubaiCompanySearchConsole from "@/assets/metrics-openadubai-search-console.png";
import dubaiCompanyAnalytics from "@/assets/metrics-openadubai-analytics.png";
import sellPracticeSearchConsole from "@/assets/metrics-sellpractice-search-console.png";
import sellPracticeAnalytics from "@/assets/metrics-sellpractice-analytics.png";
import pearlAccountantsSearchConsole from "@/assets/metrics-pearlaccountants-search-console.png";
import pearlAccountantsAnalytics from "@/assets/metrics-pearlaccountants-analytics.png";
import pearlAccountantsGenerativeAI from "@/assets/metrics-generative-ai-pearlaccountants.png";
import sellPracticeGenerativeAI from "@/assets/metrics-generative-ai-sellpractice.png";
import startBusinessGenerativeAI from "@/assets/metrics-generative-ai-startmybusiness.png";
import dubaiCompanyGenerativeAI from "@/assets/metrics-generative-ai-openadubai.png";
import europeanCompanyGenerativeAI from "@/assets/metrics-generative-ai-openaeuropean.png";
import readymadeCompaniesGenerativeAI from "@/assets/metrics-generative-ai-readymadecompanies.png";
import uciGenerativeAI from "@/assets/metrics-generative-ai-uci.png";
import startBusinessGoogleAds from "@/assets/metrics-google-ads-startmybusiness.png";
import sellPracticeGoogleAds from "@/assets/metrics-google-ads-sellpractice.png";
import googleAdsOverview from "@/assets/metrics-google-ads-overview.png";
import amazonProductListings from "@/assets/metrics-amazon-product-listings.png";
import amazonOrders from "@/assets/metrics-amazon-orders.png";

const metricsData = [
  {
    title: "Google Search Console",
    screenshots: [
      { src: metrics2, alt: "Google Search Console report 1", label: "Google Search Console report" },
      { src: metrics5, alt: "Google Search Console report 2", label: "Google Search Console report" },
      { src: metrics8, alt: "Google Search Console report 3", label: "Google Search Console report" },
      { src: startBusinessSearchConsole, alt: "Start My Business Google Search Console report", label: "startmybusiness.com" },
      { src: europeanCompanySearchConsole, alt: "Open a European Company Google Search Console report", label: "openaeuropeancompany.com" },
      { src: readymadeCompaniesSearchConsole, alt: "Readymade Companies Worldwide Google Search Console report", label: "readymadecompaniesworldwide.com" },
      { src: uciSearchConsole, alt: "UCI Ltd. Google Search Console report", label: "uci-ltd.com" },
      { src: dubaiCompanySearchConsole, alt: "Open a Dubai Company Google Search Console report", label: "openadubaicompany.com" },
      { src: sellPracticeSearchConsole, alt: "SellPractice Google Search Console report", label: "sellpractice.co.uk" },
      { src: pearlAccountantsSearchConsole, alt: "Pearl Accountants Google Search Console report", label: "pearlaccountants.com" },
    ],
  },
  {
    title: "Google Analytics",
    screenshots: [
      { src: metrics3, alt: "Google Analytics report 1", label: "Google Analytics report" },
      { src: metrics6, alt: "Google Analytics report 2", label: "Google Analytics report" },
      { src: metrics9, alt: "Google Analytics report 3", label: "Google Analytics report" },
      { src: metrics10, alt: "Google Analytics report 4", label: "Google Analytics report" },
      { src: startBusinessAnalytics, alt: "Start My Business Google Analytics report", label: "Start My Business" },
      { src: europeanCompanyAnalytics, alt: "Open a European Company Google Analytics report", label: "Open a European Company" },
      { src: readymadeCompaniesAnalytics, alt: "Readymade Companies Worldwide Google Analytics report", label: "Readymade Companies Worldwide" },
      { src: uciAnalytics, alt: "UCI Ltd. Google Analytics report", label: "UCI Ltd." },
      { src: dubaiCompanyAnalytics, alt: "Open a Dubai Company Google Analytics report", label: "Open a Dubai Company" },
      { src: sellPracticeAnalytics, alt: "SellPractice Google Analytics report", label: "SellPractice" },
      { src: pearlAccountantsAnalytics, alt: "Pearl Accountants Google Analytics report", label: "Pearl Accountants" },
    ],
  },
  {
    title: "Generative AI Results",
    screenshots: [
      { src: pearlAccountantsGenerativeAI, alt: "Pearl Accountants Google Search Console Generative AI results", label: "Pearl Accountants" },
      { src: sellPracticeGenerativeAI, alt: "SellPractice Google Search Console Generative AI results", label: "sellpractice.co.uk" },
      { src: startBusinessGenerativeAI, alt: "Start My Business Google Search Console Generative AI results", label: "Start My Business" },
      { src: dubaiCompanyGenerativeAI, alt: "Open a Dubai Company Google Search Console Generative AI results", label: "Open a Dubai Company" },
      { src: europeanCompanyGenerativeAI, alt: "Open a European Company Google Search Console Generative AI results", label: "Open a European Company" },
      { src: readymadeCompaniesGenerativeAI, alt: "Readymade Companies Worldwide Google Search Console Generative AI results", label: "Readymade Companies Worldwide" },
      { src: uciGenerativeAI, alt: "UCI Ltd. Google Search Console Generative AI results", label: "UCI Ltd." },
    ],
  },
  {
    title: "Google Ads",
    screenshots: [
      { src: startBusinessGoogleAds, alt: "Start My Business Google Ads performance overview", label: "Start My Business" },
      { src: sellPracticeGoogleAds, alt: "SellPractice Google Ads performance overview", label: "SellPractice" },
      { src: googleAdsOverview, alt: "Google Ads campaign performance overview", label: "Google Ads campaign overview" },
    ],
  },
  {
    title: "Amazon",
    screenshots: [
      { src: amazonProductListings, alt: "Amazon Seller Central product listings", label: "Amazon Seller Central · Manage products" },
      { src: amazonOrders, alt: "Amazon Seller Central customer orders", label: "Amazon Seller Central · Orders" },
    ],
  },
  {
    title: "Revenue Data",
    screenshots: [metrics1, metrics4, metrics7].map((src, index) => ({
      src,
      alt: `Revenue data report ${index + 1}`,
      label: "Revenue data report",
    })),
  },
];

export const Metrics = () => {
  return (
    <section id="metrics" className="bg-muted/30 px-4 py-24 md:py-28">
      <div className="container mx-auto max-w-6xl">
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
          <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 mb-8">
            <TabsTrigger value="search-console">Search Console</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="generative-ai">Generative AI</TabsTrigger>
            <TabsTrigger value="google-ads">Google Ads</TabsTrigger>
            <TabsTrigger value="amazon">Amazon</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
          </TabsList>

          <TabsContent value="search-console" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {metricsData[0].screenshots.map((screenshot, index) => (
                <Card key={index} className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-0">
                    <img 
                      src={screenshot.src} 
                      alt={screenshot.alt}
                      className="w-full h-auto object-contain"
                    />
                    <p className="border-t border-border/50 px-4 py-3 text-sm text-muted-foreground">{screenshot.label}</p>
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
                      src={screenshot.src} 
                      alt={screenshot.alt}
                      className="w-full h-auto object-contain"
                    />
                    <p className="border-t border-border/50 px-4 py-3 text-sm text-muted-foreground">{screenshot.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="generative-ai" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {metricsData[2].screenshots.map((screenshot, index) => (
                <Card key={index} className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-0">
                    <img 
                      src={screenshot.src} 
                      alt={screenshot.alt}
                      className="w-full h-auto object-contain"
                    />
                    <p className="border-t border-border/50 px-4 py-3 text-sm text-muted-foreground">{screenshot.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="google-ads" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {metricsData[3].screenshots.map((screenshot, index) => (
                <Card key={index} className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-0">
                    <img 
                      src={screenshot.src} 
                      alt={screenshot.alt}
                      className="w-full h-auto object-contain"
                    />
                    <p className="border-t border-border/50 px-4 py-3 text-sm text-muted-foreground">{screenshot.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="amazon" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {metricsData[4].screenshots.map((screenshot, index) => (
                <Card key={index} className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-0">
                    <img 
                      src={screenshot.src} 
                      alt={screenshot.alt}
                      className="w-full h-auto object-contain"
                    />
                    <p className="border-t border-border/50 px-4 py-3 text-sm text-muted-foreground">{screenshot.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {metricsData[5].screenshots.map((screenshot, index) => (
                <Card key={index} className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-0">
                    <img 
                      src={screenshot.src}
                      alt={screenshot.alt}
                      className="w-full h-auto object-contain"
                    />
                    <p className="border-t border-border/50 px-4 py-3 text-sm text-muted-foreground">{screenshot.label}</p>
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
