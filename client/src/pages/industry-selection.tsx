import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Smartphone, 
  Coins, 
  HeartPulse, 
  CreditCard, 
  Leaf, 
  Utensils, 
  Heart, 
  GraduationCap, 
  Users, 
  Plus 
} from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function IndustrySelection() {
  const [, setLocation] = useLocation();
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [otherIndustry, setOtherIndustry] = useState("");

  const industries = [
    { key: "Technology", name: "Technology", description: "Digital solutions & innovation", icon: Smartphone },
    { key: "Finance", name: "Finance", description: "Banking & financial services", icon: Coins },
    { key: "MedTech", name: "MedTech", description: "Healthcare & medical technology", icon: HeartPulse },
    { key: "FinTech", name: "FinTech", description: "Financial technology solutions", icon: CreditCard },
    { key: "Sustainability", name: "Sustainability", description: "Environmental & green solutions", icon: Leaf },
    { key: "Hospitality", name: "Hospitality", description: "Travel, food & accommodation", icon: Utensils },
    { key: "Wellbeing", name: "Wellbeing", description: "Health, fitness & wellness", icon: Heart },
    { key: "Education", name: "Education", description: "Learning & skill development", icon: GraduationCap },
    { key: "PeopleDevelopment", name: "People Development", description: "Human resources & training", icon: Users },
  ];

  const handleIndustrySelect = (industryKey: string) => {
    localStorage.setItem("selectedIndustry", industryKey);
    setLocation("/problem-solution");
  };

  const handleOtherIndustry = () => {
    if (otherIndustry.trim()) {
      localStorage.setItem("selectedIndustry", "Other");
      localStorage.setItem("customIndustry", otherIndustry.trim());
      setLocation("/problem-solution");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-4xl font-bold" data-testid="text-page-title">Choose Your Industry</h2>
        <p className="text-xl text-muted-foreground" data-testid="text-page-description">
          Which industry or sector are you most interested in or know about?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {industries.map((industry) => {
          const IconComponent = industry.icon;
          return (
            <button
              key={industry.key}
              onClick={() => handleIndustrySelect(industry.key)}
              className="group p-6 bg-card hover:bg-accent border border-border rounded-lg transition-all hover:shadow-lg text-left"
              data-testid={`button-industry-${industry.key.toLowerCase()}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <IconComponent className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg" data-testid={`text-industry-name-${industry.key.toLowerCase()}`}>
                    {industry.name}
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid={`text-industry-desc-${industry.key.toLowerCase()}`}>
                    {industry.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => setShowOtherInput(!showOtherInput)}
          className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
          data-testid="button-other-industry"
        >
          <Plus className="w-4 h-4" />
          Other (specify)
        </button>
      </div>

      {showOtherInput && (
        <div className="mt-6 max-w-md mx-auto space-y-4" data-testid="other-industry-input">
          <Input
            value={otherIndustry}
            onChange={(e) => setOtherIndustry(e.target.value)}
            placeholder="Please specify your industry"
            data-testid="input-custom-industry"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && otherIndustry.trim()) {
                handleOtherIndustry();
              }
            }}
          />
          <Button
            onClick={handleOtherIndustry}
            disabled={!otherIndustry.trim()}
            className="w-full"
            data-testid="button-continue-custom"
          >
            Continue with Custom Industry
          </Button>
        </div>
      )}
    </div>
  );
}
