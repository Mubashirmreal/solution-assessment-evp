import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { assessSolution } from "./services/openai";
import { assessmentSubmissionSchema } from "@shared/schema";
import { ZodError } from "zod";
import questionsData from "../client/src/data/questions.json";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get random problem for selected industry
  app.get("/api/problem/:industry", async (req, res) => {
    try {
      const { industry } = req.params;
      const problems = questionsData[industry as keyof typeof questionsData] || questionsData["Other"];
      
      if (!problems || problems.length === 0) {
        return res.status(404).json({ message: "No problems found for this industry" });
      }

      const randomIndex = Math.floor(Math.random() * problems.length);
      const problem = problems[randomIndex];

      res.json({ 
        problem,
        industry 
      });
    } catch (error) {
      console.error("Error fetching problem:", error);
      res.status(500).json({ message: "Failed to fetch problem" });
    }
  });

  // Submit assessment
  app.post("/api/assessment", async (req, res) => {
    try {
      const validatedData = assessmentSubmissionSchema.parse(req.body);
      
      // Get AI assessment
      const aiAssessment = await assessSolution(
        validatedData.problem,
        validatedData.solution,
        validatedData.industry,
        {
          profession: validatedData.userDetails.profession,
          name: validatedData.userDetails.name
        }
      );

      // Store assessment
      const assessment = await storage.createAssessment({
        name: validatedData.userDetails.name,
        email: validatedData.userDetails.email,
        phone: validatedData.userDetails.phone,
        profession: validatedData.userDetails.profession,
        organization: validatedData.userDetails.organization || null,
        industry: validatedData.industry,
        problem: validatedData.problem,
        solution: validatedData.solution,
        aiAssessment: aiAssessment,
        totalScore: aiAssessment.totalScore,
      });

      res.json({
        assessmentId: assessment.id,
        ...aiAssessment
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      
      console.error("Assessment error:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to process assessment"
      });
    }
  });

  // Get assessment result
  app.get("/api/assessment/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const assessment = await storage.getAssessment(id);
      
      if (!assessment) {
        return res.status(404).json({ message: "Assessment not found" });
      }

      res.json(assessment);
    } catch (error) {
      console.error("Error fetching assessment:", error);
      res.status(500).json({ message: "Failed to fetch assessment" });
    }
  });

  // Get available industries
  app.get("/api/industries", async (req, res) => {
    try {
      const industries = Object.keys(questionsData).filter(key => key !== "Other");
      res.json({ industries });
    } catch (error) {
      console.error("Error fetching industries:", error);
      res.status(500).json({ message: "Failed to fetch industries" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
