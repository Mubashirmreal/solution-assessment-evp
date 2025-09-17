import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ProgressIndicator } from "@/components/progress-indicator";
import { useLocation } from "wouter";

import Home from "@/pages/home";
import HowItWorks from "@/pages/how-it-works";
import UserDetails from "@/pages/user-details";
import IndustrySelection from "@/pages/industry-selection";
import ProblemSolution from "@/pages/problem-solution";
import AssessmentResults from "@/pages/assessment-results";
import NotFound from "@/pages/not-found";

function getCurrentStep(pathname: string): number {
  switch (pathname) {
    case "/":
    case "/how-it-works":
      return 1;
    case "/user-details":
      return 2;
    case "/industry-selection":
      return 3;
    case "/problem-solution":
      return 4;
    case "/assessment-results":
      return 5;
    default:
      return 1;
  }
}

function Router() {
  const [location] = useLocation();
  const currentStep = getCurrentStep(location);
  const showProgress = !["/"].includes(location);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {showProgress && <ProgressIndicator currentStep={currentStep} />}
      <div className={showProgress ? "pt-20" : ""}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/how-it-works" component={HowItWorks} />
          <Route path="/user-details" component={UserDetails} />
          <Route path="/industry-selection" component={IndustrySelection} />
          <Route path="/problem-solution" component={ProblemSolution} />
          <Route path="/assessment-results" component={AssessmentResults} />
          <Route component={NotFound} />
        </Switch>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
