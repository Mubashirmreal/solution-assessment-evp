import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Info, Check } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-center">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <p className="text-muted-foreground text-lg" data-testid="text-foundation-intro">
              Edventure Incubation Foundation presents
            </p>
            <h1 className="text-5xl lg:text-6xl font-bold gradient-text leading-tight" data-testid="text-main-title">
              Solution Assessment
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-main-description">
              Test your problem-solving skills with real-world business challenges. Get instant AI-powered feedback and discover your entrepreneurial potential.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => setLocation("/how-it-works")}
              className="text-lg font-medium px-8 py-4"
              data-testid="button-get-started"
            >
              <Play className="w-5 h-5 mr-2" />
              Get Started
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setLocation("/how-it-works")}
              className="text-lg font-medium px-8 py-4"
              data-testid="button-learn-more"
            >
              <Info className="w-5 h-5 mr-2" />
              Learn More
            </Button>
          </div>
        </div>
        
        <div className="flex-1 lg:max-w-md">
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold" data-testid="text-benefits-title">What You'll Get</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium" data-testid="text-benefit-challenge">Industry-Specific Challenge</p>
                      <p className="text-sm text-muted-foreground" data-testid="text-benefit-challenge-desc">Real business problems from your field of interest</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium" data-testid="text-benefit-feedback">AI-Powered Feedback</p>
                      <p className="text-sm text-muted-foreground" data-testid="text-benefit-feedback-desc">Instant assessment with detailed suggestions</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium" data-testid="text-benefit-assessment">Skills Assessment</p>
                      <p className="text-sm text-muted-foreground" data-testid="text-benefit-assessment-desc">Comprehensive evaluation across multiple criteria</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
