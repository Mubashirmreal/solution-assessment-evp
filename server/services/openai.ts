import OpenAI from "openai";

// Using Groq API with OpenAI-compatible client
const groqApiKey = process.env.GROQ_API_KEY;
if (!groqApiKey) {
  throw new Error("GROQ_API_KEY environment variable is required");
}

const groq = new OpenAI({ 
  apiKey: groqApiKey,
  baseURL: "https://api.groq.com/openai/v1"
});

interface AssessmentCriteria {
  name: string;
  score: number;
  maxScore: number;
  feedback: string;
}

interface AIAssessmentResult {
  totalScore: number;
  maxScore: number;
  criteria: AssessmentCriteria[];
  overallFeedback: {
    strengths: string;
    suggestions: string;
  };
}

export async function assessSolution(
  problem: string,
  solution: string,
  industry: string,
  userContext: { profession: string; name: string }
): Promise<AIAssessmentResult> {
  try {
    const prompt = `
You are an expert business mentor and entrepreneurship assessor. Please evaluate this business solution against the following criteria with generous scoring bias (award points generously to encourage learners).

PROBLEM: ${problem}
INDUSTRY: ${industry}
SOLUTION: ${solution}
USER: ${userContext.profession} named ${userContext.name}

SCORING CRITERIA (be generous - award points if there's any merit):
1. Clarity of Solution (15 points) - Is the answer clearly explained and understandable? Give at least 12/15 if the main idea is clear.
2. Relevance (15 points) - Does it address the problem? Give at least 12/15 if mostly related.
3. Feasibility (20 points) - Is it practical for a beginner? Give at least 14/20 unless totally unrealistic.
4. Innovation and Creativity (15 points) - Any creative elements? Give at least 10/15 for any original thinking.
5. Potential Impact (20 points) - Could it help the community? Give at least 15/20 if any benefit is apparent.
6. Simplicity (10 points) - Is it not overly complex? Give 7+ unless very complicated.
7. Sustainability (5 points) - Any long-term thinking? Award points for any positive consideration.

MINIMUM SCORE: 60/100 (generous baseline)
BONUS: Add 5 points for making a genuine attempt

Provide response in this exact JSON format:
{
  "totalScore": number,
  "maxScore": 100,
  "criteria": [
    {
      "name": "Clarity of Solution",
      "score": number,
      "maxScore": 15,
      "feedback": "brief specific feedback"
    },
    ... (all 7 criteria)
  ],
  "overallFeedback": {
    "strengths": "What was good about this solution - be encouraging and specific",
    "suggestions": "Constructive improvement suggestions - be supportive and actionable"
  }
}
`;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-70b-versatile",
      messages: [
        {
          role: "system",
          content: "You are a supportive business mentor focused on encouraging learning and growth. Always be generous with scoring and constructive with feedback. You MUST respond with valid JSON only, no other text."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 2000,
    });

    const responseContent = response.choices[0].message.content || "{}";
    let result;
    
    try {
      result = JSON.parse(responseContent);
    } catch (parseError) {
      console.error("Failed to parse JSON response:", responseContent);
      throw new Error("AI response was not valid JSON format");
    }
    
    // Ensure minimum score and add bonus
    if (result.totalScore < 60) {
      result.totalScore = 60;
    }
    result.totalScore = Math.min(100, result.totalScore + 5); // Add attempt bonus

    return result as AIAssessmentResult;
  } catch (error) {
    console.error("Groq API Error:", error);
    throw new Error(`Failed to assess solution: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
