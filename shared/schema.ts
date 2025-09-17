import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const assessments = pgTable("assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  profession: text("profession").notNull(),
  organization: text("organization"),
  industry: text("industry").notNull(),
  problem: text("problem").notNull(),
  solution: text("solution").notNull(),
  aiAssessment: jsonb("ai_assessment"),
  totalScore: integer("total_score"),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

export const insertAssessmentSchema = createInsertSchema(assessments).omit({
  id: true,
  createdAt: true,
});

export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type Assessment = typeof assessments.$inferSelect;

// User data types for form handling
export const userDetailsSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(1, "Phone number is required"),
  profession: z.enum(["student", "working-professional", "founder", "other"]),
  organization: z.string().optional(),
});

export type UserDetails = z.infer<typeof userDetailsSchema>;

// Assessment submission schema
export const assessmentSubmissionSchema = z.object({
  userDetails: userDetailsSchema,
  industry: z.string().min(1, "Industry selection is required"),
  problem: z.string().min(1, "Problem is required"),
  solution: z.string().min(1, "Solution is required").max(500, "Solution too long"),
});

export type AssessmentSubmission = z.infer<typeof assessmentSubmissionSchema>;
