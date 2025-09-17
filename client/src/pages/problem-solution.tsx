import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Clock, Send, Save, Lightbulb } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { countWords, validateSolution } from "@/lib/assessment-flow";
import { useToast } from "@/hooks/use-toast";

export default function ProblemSolution() {
  const [, setLocation] = useLocation();
  const [solution, setSolution] = useState("");
  const [savedDraft, setSavedDraft] = useState("");
  const { toast } = useToast();

  const selectedIndustry = localStorage.getItem("selectedIndustry") || "";

  const { data: problemData, isLoading } = useQuery({
    queryKey: ['/api/problem', selectedIndustry],
    enabled: !!selectedIndustry,
  });

  const assessmentMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest("POST", "/api/assessment", data);
    },
    onSuccess: (response) => {
      response.json().then((result) => {
        localStorage.setItem("assessmentResult", JSON.stringify(result));
        setLocation("/assessment-results");
      });
    },
    onError: (error) => {
      toast({
        title: "Assessment Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    const draft = localStorage.getItem("solutionDraft");
    if (draft) {
      setSolution(draft);
      setSavedDraft(draft);
    }
  }, []);

  const handleSolutionChange = (value: string) => {
    setSolution(value);
  };

  const handleSaveDraft = () => {
    localStorage.setItem("solutionDraft", solution);
    setSavedDraft(solution);
    toast({
      title: "Draft Saved",
      description: "Your solution has been saved locally.",
    });
  };

  const handleSubmitSolution = () => {
    if (!validateSolution(solution)) {
      toast({
        title: "Invalid Solution",
        description: "Please provide a solution between 1-100 words.",
        variant: "destructive",
      });
      return;
    }

    const userDetails = JSON.parse(localStorage.getItem("assessmentUserDetails") || "{}");
    
    assessmentMutation.mutate({
      userDetails,
      industry: selectedIndustry,
      problem: problemData?.problem || "",
      solution: solution.trim(),
    });
  };

  const wordCount = countWords(solution);
  const isValidSolution = validateSolution(solution);
  const hasUnsavedChanges = solution !== savedDraft;

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center">
          <p className="text-muted-foreground" data-testid="text-loading">Loading your challenge...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-4xl font-bold" data-testid="text-page-title">Business Challenge</h2>
        <p className="text-xl text-muted-foreground" data-testid="text-page-description">
          Here's a real-world problem for you to solve
        </p>
      </div>

      <div className="space-y-8">
        <Card className="shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3" data-testid="text-problem-title">Problem Statement</h3>
                <p className="text-lg leading-relaxed" data-testid="text-problem-statement">
                  {problemData?.problem || "Loading problem..."}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardContent className="p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold" data-testid="text-solution-title">Your Solution</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span data-testid="text-word-limit">Max 100 words</span>
                </div>
              </div>
              
              <p className="text-muted-foreground" data-testid="text-solution-instructions">
                Describe your solution for this problem and how you'd implement it. Be specific about your approach.
              </p>

              <div className="relative">
                <Textarea
                  value={solution}
                  onChange={(e) => handleSolutionChange(e.target.value)}
                  rows={6}
                  className="resize-none pr-20"
                  placeholder="Type your solution here..."
                  data-testid="textarea-solution"
                />
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <span
                    className={`text-sm font-medium transition-colors ${
                      wordCount > 80 ? (wordCount > 100 ? 'text-destructive' : 'text-yellow-600') : ''
                    }`}
                    data-testid="text-word-count"
                  >
                    {wordCount}/100
                  </span>
                  <div className="w-1 h-4 bg-border"></div>
                  <Clock className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleSubmitSolution}
                  disabled={!isValidSolution || assessmentMutation.isPending}
                  className="flex-1 py-4 text-lg font-medium"
                  data-testid="button-submit-solution"
                >
                  {assessmentMutation.isPending ? (
                    <>Processing...</>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Submit Solution
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleSaveDraft}
                  disabled={!solution.trim() || !hasUnsavedChanges}
                  className="px-6 py-4 text-lg font-medium"
                  data-testid="button-save-draft"
                >
                  <Save className="w-5 h-5 mr-2" />
                  Save Draft
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-accent/50 border-accent">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Lightbulb className="w-3 h-3 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2" data-testid="text-tips-title">Tips for a Great Solution</h4>
                <ul className="text-sm text-muted-foreground space-y-1" data-testid="list-tips">
                  <li>• Be specific about your implementation approach</li>
                  <li>• Consider the target audience and their needs</li>
                  <li>• Think about feasibility and resources required</li>
                  <li>• Mention potential challenges and how to address them</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
