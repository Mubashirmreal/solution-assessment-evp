import { Button } from "@/components/ui/button";
import { User, Briefcase, Brain, Star } from "lucide-react";
import { useLocation } from "wouter";

export default function HowItWorks() {
  const [, setLocation] = useLocation();

  const steps = [
    {
      icon: User,
      title: "Enter Your Details",
      description: "Provide basic information about yourself and your background"
    },
    {
      icon: Briefcase,
      title: "Choose Your Industry",
      description: "Select the industry or sector you're most interested in"
    },
    {
      icon: Brain,
      title: "Solve a Challenge",
      description: "Tackle a real-world business problem in your chosen field"
    },
    {
      icon: Star,
      title: "Get Your Score",
      description: "Receive instant AI feedback and suggestions for improvement"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center space-y-8">
        <h2 className="text-4xl font-bold" data-testid="text-how-it-works-title">How It Works</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-how-it-works-description">
          Follow these simple steps to assess your problem-solving skills and get valuable feedback
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        {steps.map((step, index) => {
          const IconComponent = step.icon;
          return (
            <div key={index} className="text-center space-y-4" data-testid={`step-${index + 1}`}>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <IconComponent className="w-8 h-8 text-primary" data-testid={`icon-step-${index + 1}`} />
              </div>
              <h3 className="text-xl font-semibold" data-testid={`text-step-title-${index + 1}`}>{step.title}</h3>
              <p className="text-muted-foreground" data-testid={`text-step-desc-${index + 1}`}>{step.description}</p>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-12">
        <Button
          size="lg"
          onClick={() => setLocation("/user-details")}
          className="text-lg font-medium px-8 py-4"
          data-testid="button-continue"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
