import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, MessageCircle, ThumbsUp, ArrowUp, RefreshCw, Download, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

interface AssessmentResult {
  totalScore: number;
  maxScore: number;
  criteria: Array<{
    name: string;
    score: number;
    maxScore: number;
    feedback: string;
  }>;
  overallFeedback: {
    strengths: string;
    suggestions: string;
  };
}

export default function AssessmentResults() {
  const [, setLocation] = useLocation();
  const [result, setResult] = useState<AssessmentResult | null>(null);

  useEffect(() => {
    const savedResult = localStorage.getItem("assessmentResult");
    if (savedResult) {
      setResult(JSON.parse(savedResult));
    } else {
      // Redirect to home if no result found
      setLocation("/");
    }
  }, [setLocation]);

  const handleTryAnother = () => {
    // Clear current assessment data but keep user details
    localStorage.removeItem("selectedIndustry");
    localStorage.removeItem("assessmentResult");
    localStorage.removeItem("solutionDraft");
    setLocation("/industry-selection");
  };

  const handleDownloadReport = () => {
    if (!result) return;

    const reportData = {
      assessmentDate: new Date().toLocaleDateString(),
      totalScore: result.totalScore,
      maxScore: result.maxScore,
      criteria: result.criteria,
      feedback: result.overallFeedback,
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'assessment-report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFinish = () => {
    // Clear all assessment data
    localStorage.clear();
    setLocation("/");
  };

  if (!result) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center">
          <p className="text-muted-foreground" data-testid="text-loading">Loading your results...</p>
        </div>
      </div>
    );
  }

  const scorePercentage = (result.totalScore / result.maxScore) * 100;
  const strokeDasharray = 314; // 2π * 50 (radius)
  const strokeDashoffset = strokeDasharray - (strokeDasharray * scorePercentage) / 100;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center space-y-4 mb-12">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
          <Trophy className="w-8 h-8 text-primary" data-testid="icon-trophy" />
        </div>
        <h2 className="text-4xl font-bold" data-testid="text-page-title">Assessment Complete!</h2>
        <p className="text-xl text-muted-foreground" data-testid="text-page-description">
          Here's your detailed feedback and score
        </p>
      </div>

      <div className="space-y-8">
        <Card className="shadow-lg">
          <CardContent className="p-8 text-center">
            <div className="space-y-6">
              <div>
                <div className="relative w-32 h-32 mx-auto">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      className="text-muted opacity-20"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      className="text-primary"
                      strokeLinecap="round"
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={strokeDashoffset}
                      style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary" data-testid="text-total-score">
                        {result.totalScore}
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid="text-max-score">
                        /{result.maxScore}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-2" data-testid="text-result-title">Excellent Work!</h3>
                <p className="text-muted-foreground" data-testid="text-result-description">
                  You've demonstrated strong problem-solving abilities
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardContent className="p-8">
            <h3 className="text-xl font-semibold mb-6" data-testid="text-breakdown-title">Score Breakdown</h3>
            <div className="space-y-4">
              {result.criteria.map((criterion, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-accent/30 rounded-lg"
                  data-testid={`criterion-${index}`}
                >
                  <div>
                    <div className="font-medium" data-testid={`text-criterion-name-${index}`}>
                      {criterion.name}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-criterion-feedback-${index}`}>
                      {criterion.feedback}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary" data-testid={`text-criterion-score-${index}`}>
                      {criterion.score}/{criterion.maxScore}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardContent className="p-8">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2" data-testid="text-feedback-title">
              <MessageCircle className="w-5 h-5 text-primary" />
              AI Feedback
            </h3>
            
            <div className="space-y-6">
              <div className="p-6 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                <h4 className="font-semibold text-green-700 dark:text-green-400 mb-3 flex items-center gap-2" data-testid="text-strengths-title">
                  <ThumbsUp className="w-4 h-4" />
                  Strengths
                </h4>
                <p className="text-muted-foreground" data-testid="text-strengths-content">
                  {result.overallFeedback.strengths}
                </p>
              </div>

              <div className="p-6 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <h4 className="font-semibold text-yellow-700 dark:text-yellow-400 mb-3 flex items-center gap-2" data-testid="text-suggestions-title">
                  <ArrowUp className="w-4 h-4" />
                  Suggestions for Improvement
                </h4>
                <p className="text-muted-foreground" data-testid="text-suggestions-content">
                  {result.overallFeedback.suggestions}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={handleTryAnother}
            className="flex-1 py-4 text-lg font-medium"
            data-testid="button-try-another"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Try Another Problem
          </Button>
          <Button
            variant="outline"
            onClick={handleDownloadReport}
            className="flex-1 py-4 text-lg font-medium"
            data-testid="button-download"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Report
          </Button>
          <Button
            variant="outline"
            onClick={handleFinish}
            className="px-8 py-4 text-lg font-medium"
            data-testid="button-finish"
          >
            <Check className="w-5 h-5 mr-2" />
            Finish
          </Button>
        </div>
      </div>
    </div>
  );
}
