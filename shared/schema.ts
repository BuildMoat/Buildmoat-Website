import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, json, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull(),
  resetToken: text("reset_token"),
  resetTokenExpiry: timestamp("reset_token_expiry"),
});

// Admin login sessions, read and written by connect-pg-simple. Declared here so
// that drizzle-kit never treats the table as unknown and offers to drop it.
export const sessions = pgTable("session", {
  sid: varchar("sid").primaryKey(),
  sess: json("sess").notNull(),
  expire: timestamp("expire", { precision: 6 }).notNull(),
}, (table) => [index("IDX_session_expire").on(table.expire)]);

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const leads = pgTable("leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  companyName: text("company_name").notNull(),
  role: text("role").notNull(),
  industry: text("industry").notNull(),
  companySize: text("company_size").notNull(),
  biggestChallenge: text("biggest_challenge").notNull(),
  website: text("website"),
  location: text("location"),
  howDidYouHear: text("how_did_you_hear"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
  createdAt: true,
});

export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;

export const assessments = pgTable("assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  leadId: varchar("lead_id").notNull().references(() => leads.id),
  threatScore: integer("threat_score").notNull(),
  moatScore: integer("moat_score").notNull(),
  totalScore: integer("total_score").notNull(),
  scoreBand: text("score_band").notNull(),
  missionAlignment: integer("mission_alignment").notNull(),
  organicLeadership: integer("organic_leadership").notNull(),
  authenticEngagement: integer("authentic_engagement").notNull(),
  tribalIdentity: integer("tribal_identity").notNull(),
  emailStatus: text("email_status").notNull().default("pending"),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

export const insertAssessmentSchema = createInsertSchema(assessments).omit({
  id: true,
  completedAt: true,
});

export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type Assessment = typeof assessments.$inferSelect;

export const assessmentAnswers = pgTable("assessment_answers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  assessmentId: varchar("assessment_id").notNull().references(() => assessments.id),
  questionNumber: integer("question_number").notNull(),
  category: text("category").notNull(),
  selectedOption: text("selected_option"),
  sliderValue: integer("slider_value"),
  points: integer("points").notNull(),
});

export const insertAssessmentAnswerSchema = createInsertSchema(assessmentAnswers).omit({
  id: true,
});

export type InsertAssessmentAnswer = z.infer<typeof insertAssessmentAnswerSchema>;
export type AssessmentAnswer = typeof assessmentAnswers.$inferSelect;

export const authorityValueAssessments = pgTable("authority_value_assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  submissionKey: varchar("submission_key", { length: 64 }).notNull().unique(),
  accessTokenHash: text("access_token_hash").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  organisationName: text("organisation_name").notNull(),
  jobTitle: text("job_title").notNull(),
  country: text("country").notNull(),
  telephone: text("telephone"),
  website: text("website"),
  additionalComments: text("additional_comments"),
  marketingConsent: boolean("marketing_consent").notNull().default(false),
  privacyNoticeVersion: text("privacy_notice_version").notNull(),
  organisationType: text("organisation_type").notNull(),
  regulatoryStatus: text("regulatory_status").notNull(),
  workflow: text("workflow").notNull(),
  stage: text("stage").notNull(),
  authorityStatus: text("authority_status").notNull(),
  commercialStatus: text("commercial_status").notNull(),
  leadClassification: text("lead_classification").notNull(),
  pilotReadiness: text("pilot_readiness").notNull(),
  urgentReview: boolean("urgent_review").notNull().default(false),
  answers: jsonb("answers").$type<Record<string, unknown>>().notNull(),
  result: jsonb("result").$type<Record<string, unknown>>().notNull(),
  qualification: jsonb("qualification").$type<Record<string, unknown>>().notNull(),
  emailStatus: text("email_status").notNull().default("pending"),
  emailAttempts: integer("email_attempts").notNull().default(0),
  followUpStatus: text("follow_up_status").notNull().default("new"),
  lastEmailAttemptAt: timestamp("last_email_attempt_at"),
  lastEmailSentAt: timestamp("last_email_sent_at"),
  rulesVersion: text("rules_version").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAuthorityValueAssessmentSchema = createInsertSchema(authorityValueAssessments).omit({
  id: true,
  createdAt: true,
});
export type InsertAuthorityValueAssessment = z.infer<typeof insertAuthorityValueAssessmentSchema>;
export type AuthorityValueAssessment = typeof authorityValueAssessments.$inferSelect;

export const productLeads = pgTable("product_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  companyName: text("company_name").notNull(),
  productName: text("product_name").notNull(),
  role: text("role").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertProductLeadSchema = createInsertSchema(productLeads).omit({
  id: true,
  createdAt: true,
});

export type InsertProductLead = z.infer<typeof insertProductLeadSchema>;
export type ProductLead = typeof productLeads.$inferSelect;

export const productAssessments = pgTable("product_assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  leadId: varchar("lead_id").notNull().references(() => productLeads.id),
  totalScore: integer("total_score").notNull(),
  scoreBand: text("score_band").notNull(),
  emailStatus: text("email_status").notNull().default("pending"),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

export const insertProductAssessmentSchema = createInsertSchema(productAssessments).omit({
  id: true,
  completedAt: true,
});

export type InsertProductAssessment = z.infer<typeof insertProductAssessmentSchema>;
export type ProductAssessment = typeof productAssessments.$inferSelect;

export const productAssessmentAnswers = pgTable("product_assessment_answers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  assessmentId: varchar("assessment_id").notNull().references(() => productAssessments.id),
  questionNumber: integer("question_number").notNull(),
  section: text("section").notNull(),
  selectedOption: text("selected_option").notNull(),
  points: integer("points").notNull(),
});

export const insertProductAssessmentAnswerSchema = createInsertSchema(productAssessmentAnswers).omit({
  id: true,
});

export type InsertProductAssessmentAnswer = z.infer<typeof insertProductAssessmentAnswerSchema>;
export type ProductAssessmentAnswer = typeof productAssessmentAnswers.$inferSelect;

export const waitlistEmails = pgTable("waitlist_emails", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  name: text("name"),
  role: text("role"),
  source: text("source").notNull().default("workshop-jan-2026"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertWaitlistEmailSchema = createInsertSchema(waitlistEmails).omit({
  id: true,
  createdAt: true,
}).extend({
  source: z.string().optional().default("workshop-jan-2026"),
  name: z.string().optional(),
  role: z.string().optional(),
});

export type InsertWaitlistEmail = z.infer<typeof insertWaitlistEmailSchema>;
export type WaitlistEmail = typeof waitlistEmails.$inferSelect;

export const skillsMapperLeads = pgTable("skills_mapper_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  jobTitle: text("job_title").notNull(),
  company: text("company").notNull(),
  roleType: text("role_type").notNull(),
  teamSize: text("team_size").notNull(),
  aiUsage: text("ai_usage").notNull(),
  tasksAndTools: text("tasks_and_tools").notNull(),
  aiChallenge: text("ai_challenge").notNull(),
  urgency: text("urgency").notNull(),
  reportHtml: text("report_html"),
  emailStatus: text("email_status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSkillsMapperLeadSchema = createInsertSchema(skillsMapperLeads).omit({
  id: true,
  createdAt: true,
});

export type InsertSkillsMapperLead = z.infer<typeof insertSkillsMapperLeadSchema>;
export type SkillsMapperLead = typeof skillsMapperLeads.$inferSelect;

export const complianceWaitlist = pgTable("compliance_waitlist", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertComplianceWaitlistSchema = createInsertSchema(complianceWaitlist).omit({
  id: true,
  createdAt: true,
});

export type InsertComplianceWaitlist = z.infer<typeof insertComplianceWaitlistSchema>;
export type ComplianceWaitlistEntry = typeof complianceWaitlist.$inferSelect;

export const demoRequests = pgTable("demo_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  jobRole: text("job_role").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company").notNull(),
  subSector: text("sub_sector").notNull(),
  challenges: text("challenges").array().notNull(),
  companySize: text("company_size").notNull(),
  howFound: text("how_found"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const paidResourceOrders = pgTable("paid_resource_orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  stripeEventId: text("stripe_event_id").notNull().unique(),
  stripeSessionId: text("stripe_session_id").notNull().unique(),
  resourceId: text("resource_id").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerName: text("customer_name"),
  fulfillmentStatus: text("fulfillment_status").notNull().default("pending"),
  fulfilledAt: timestamp("fulfilled_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertDemoRequestSchema = createInsertSchema(demoRequests).omit({
  id: true,
  createdAt: true,
}).extend({
  phone: z.string().optional(),
  howFound: z.string().optional(),
  challenges: z.array(z.string()).optional().default([]),
});

export type InsertDemoRequest = z.infer<typeof insertDemoRequestSchema>;
export type DemoRequest = typeof demoRequests.$inferSelect;

// ─── SMF Diagnostic ───────────────────────────────────────────────────────────

export const smfDiagnosticSessions = pgTable("smf_diagnostic_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  smfRole: text("smf_role").notNull(),
  targetPipeline: text("target_pipeline").notNull(),
  q1Points: integer("q1_points").notNull(),
  q1Label: text("q1_label").notNull(),
  q2Points: integer("q2_points").notNull(),
  q2Label: text("q2_label").notNull(),
  q3Points: integer("q3_points").notNull(),
  q3Label: text("q3_label").notNull(),
  q4Points: integer("q4_points").notNull(),
  q4Label: text("q4_label").notNull(),
  q5Points: integer("q5_points").notNull(),
  q5Label: text("q5_label").notNull(),
  q6Points: integer("q6_points").notNull(),
  q6Label: text("q6_label").notNull(),
  totalScore: integer("total_score").notNull(),
  exposureTier: text("exposure_tier").notNull(), // CRITICAL_EXPOSURE | MODERATE_EXPOSURE | DEFENSIBLE_STANDARD
  identityLinked: boolean("identity_linked").notNull().default(false),
  retentionExpiryAt: timestamp("retention_expiry_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSmfDiagnosticSessionSchema = createInsertSchema(smfDiagnosticSessions).omit({
  id: true,
  createdAt: true,
});

export type InsertSmfDiagnosticSession = z.infer<typeof insertSmfDiagnosticSessionSchema>;
export type SmfDiagnosticSession = typeof smfDiagnosticSessions.$inferSelect;

export const smfDiagnosticLeads = pgTable("smf_diagnostic_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").notNull().references(() => smfDiagnosticSessions.id),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  workEmail: text("work_email").notNull(),
  firmName: text("firm_name").notNull(),
  jobTitle: text("job_title").notNull(),
  phone: text("phone"),
  consentAt: timestamp("consent_at").defaultNow().notNull(),
  retentionExpiryAt: timestamp("retention_expiry_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSmfDiagnosticLeadSchema = createInsertSchema(smfDiagnosticLeads).omit({
  id: true,
  createdAt: true,
  consentAt: true,
}).extend({
  phone: z.string().optional(),
});

export type InsertSmfDiagnosticLead = z.infer<typeof insertSmfDiagnosticLeadSchema>;
export type SmfDiagnosticLead = typeof smfDiagnosticLeads.$inferSelect;
