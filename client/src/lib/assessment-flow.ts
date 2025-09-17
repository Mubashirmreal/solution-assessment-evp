export interface UserDetails {
  name: string;
  email: string;
  phone: string;
  profession: 'student' | 'working-professional' | 'founder' | 'other';
  organization?: string;
}

export interface AssessmentState {
  currentStep: number;
  userDetails: UserDetails | null;
  selectedIndustry: string | null;
  currentProblem: string | null;
  solution: string | null;
  assessmentResult: any | null;
}

export const initialAssessmentState: AssessmentState = {
  currentStep: 1,
  userDetails: null,
  selectedIndustry: null,
  currentProblem: null,
  solution: null,
  assessmentResult: null,
};

export function validateUserDetails(details: Partial<UserDetails>): boolean {
  return !!(
    details.name &&
    details.email &&
    details.phone &&
    details.profession &&
    (details.profession === 'student' || details.organization)
  );
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

export function validateSolution(solution: string): boolean {
  const wordCount = countWords(solution);
  return wordCount > 0 && wordCount <= 100;
}
