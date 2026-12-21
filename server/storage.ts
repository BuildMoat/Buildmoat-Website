import { 
  type User, 
  type InsertUser,
  type Lead,
  type InsertLead,
  type Assessment,
  type InsertAssessment,
  type AssessmentAnswer,
  type InsertAssessmentAnswer,
  type ProductLead,
  type InsertProductLead,
  type ProductAssessment,
  type InsertProductAssessment,
  type ProductAssessmentAnswer,
  type InsertProductAssessmentAnswer,
  type WaitlistEmail,
  type InsertWaitlistEmail,
  type SkillsMapperLead,
  type InsertSkillsMapperLead,
  type ComplianceWaitlistEntry,
  type InsertComplianceWaitlist,
  type DemoRequest,
  type InsertDemoRequest,
  type AuthorityValueAssessment,
  type InsertAuthorityValueAssessment,
  leads,
  assessments,
  assessmentAnswers,
  productLeads,
  productAssessments,
  productAssessmentAnswers,
  users,
  waitlistEmails,
  skillsMapperLeads,
  complianceWaitlist,
  demoRequests,
  authorityValueAssessments,
} from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { desc, eq, lt, sql } from "drizzle-orm";

export interface LeadWithAssessment {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
  role: string;
  industry: string;
  companySize: string;
  biggestChallenge: string;
  website: string | null;
  location: string | null;
  howDidYouHear: string | null;
  createdAt: Date;
  assessmentId: string | null;
  threatScore: number | null;
  moatScore: number | null;
  totalScore: number | null;
  scoreBand: string | null;
  missionAlignment: number | null;
  organicLeadership: number | null;
  authenticEngagement: number | null;
  tribalIdentity: number | null;
  emailStatus: string | null;
  completedAt: Date | null;
}

export interface ProductLeadWithAssessment {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
  productName: string;
  role: string;
  createdAt: Date;
  assessmentId: string | null;
  totalScore: number | null;
  scoreBand: string | null;
  emailStatus: string | null;
  completedAt: Date | null;
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserResetToken(username: string, token: string | null, expiry: Date | null): Promise<void>;
  getUserByResetToken(token: string): Promise<User | undefined>;
  updateUserPassword(username: string, hashedPassword: string): Promise<void>;
  
  createLead(lead: InsertLead): Promise<Lead>;
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  createAssessmentAnswers(answers: InsertAssessmentAnswer[]): Promise<AssessmentAnswer[]>;
  updateAssessmentEmailStatus(id: string, status: string): Promise<void>;
  getLeadsWithAssessments(): Promise<LeadWithAssessment[]>;
  
  createProductLead(lead: InsertProductLead): Promise<ProductLead>;
  createProductAssessment(assessment: InsertProductAssessment): Promise<ProductAssessment>;
  createProductAssessmentAnswers(answers: InsertProductAssessmentAnswer[]): Promise<ProductAssessmentAnswer[]>;
  updateProductAssessmentEmailStatus(id: string, status: string): Promise<void>;
  getProductLeadsWithAssessments(): Promise<ProductLeadWithAssessment[]>;
  
  createWaitlistEmail(email: InsertWaitlistEmail): Promise<WaitlistEmail>;
  getWaitlistEmails(): Promise<WaitlistEmail[]>;
  
  createSkillsMapperLead(lead: InsertSkillsMapperLead): Promise<SkillsMapperLead>;
  updateSkillsMapperLeadReport(id: string, reportHtml: string, emailStatus: string): Promise<void>;
  getSkillsMapperLeads(): Promise<SkillsMapperLead[]>;

  createComplianceWaitlistEntry(entry: InsertComplianceWaitlist): Promise<ComplianceWaitlistEntry>;
  getComplianceWaitlistEntries(): Promise<ComplianceWaitlistEntry[]>;

  createDemoRequest(request: InsertDemoRequest): Promise<DemoRequest>;
  getDemoRequests(): Promise<DemoRequest[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async updateUserResetToken(username: string, token: string | null, expiry: Date | null): Promise<void> {
    await db.update(users)
      .set({ resetToken: token, resetTokenExpiry: expiry })
      .where(eq(users.username, username));
  }

  async getUserByResetToken(token: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.resetToken, token));
    return result[0];
  }

  async updateUserPassword(username: string, hashedPassword: string): Promise<void> {
    await db.update(users)
      .set({ password: hashedPassword, resetToken: null, resetTokenExpiry: null })
      .where(eq(users.username, username));
  }

  async createLead(insertLead: InsertLead): Promise<Lead> {
    const result = await db.insert(leads).values(insertLead).returning();
    return result[0];
  }

  async createAssessment(insertAssessment: InsertAssessment): Promise<Assessment> {
    const result = await db.insert(assessments).values(insertAssessment).returning();
    return result[0];
  }

  async createAssessmentAnswers(insertAnswers: InsertAssessmentAnswer[]): Promise<AssessmentAnswer[]> {
    const result = await db.insert(assessmentAnswers).values(insertAnswers).returning();
    return result;
  }

  async updateAssessmentEmailStatus(id: string, status: string): Promise<void> {
    await db.update(assessments)
      .set({ emailStatus: status })
      .where(eq(assessments.id, id));
  }

  async getLeadsWithAssessments(): Promise<LeadWithAssessment[]> {
    const result = await db
      .select({
        id: leads.id,
        firstName: leads.firstName,
        lastName: leads.lastName,
        email: leads.email,
        companyName: leads.companyName,
        role: leads.role,
        industry: leads.industry,
        companySize: leads.companySize,
        biggestChallenge: leads.biggestChallenge,
        website: leads.website,
        location: leads.location,
        howDidYouHear: leads.howDidYouHear,
        createdAt: leads.createdAt,
        assessmentId: assessments.id,
        threatScore: assessments.threatScore,
        moatScore: assessments.moatScore,
        totalScore: assessments.totalScore,
        scoreBand: assessments.scoreBand,
        missionAlignment: assessments.missionAlignment,
        organicLeadership: assessments.organicLeadership,
        authenticEngagement: assessments.authenticEngagement,
        tribalIdentity: assessments.tribalIdentity,
        emailStatus: assessments.emailStatus,
        completedAt: assessments.completedAt,
      })
      .from(leads)
      .leftJoin(assessments, eq(leads.id, assessments.leadId))
      .orderBy(leads.createdAt);

    return result as LeadWithAssessment[];
  }

  async createProductLead(insertLead: InsertProductLead): Promise<ProductLead> {
    const result = await db.insert(productLeads).values(insertLead).returning();
    return result[0];
  }

  async createProductAssessment(insertAssessment: InsertProductAssessment): Promise<ProductAssessment> {
    const result = await db.insert(productAssessments).values(insertAssessment).returning();
    return result[0];
  }

  async createProductAssessmentAnswers(insertAnswers: InsertProductAssessmentAnswer[]): Promise<ProductAssessmentAnswer[]> {
    const result = await db.insert(productAssessmentAnswers).values(insertAnswers).returning();
    return result;
  }

  async updateProductAssessmentEmailStatus(id: string, status: string): Promise<void> {
    await db.update(productAssessments)
      .set({ emailStatus: status })
      .where(eq(productAssessments.id, id));
  }

  async getProductLeadsWithAssessments(): Promise<ProductLeadWithAssessment[]> {
    const result = await db
      .select({
        id: productLeads.id,
        firstName: productLeads.firstName,
        lastName: productLeads.lastName,
        email: productLeads.email,
        companyName: productLeads.companyName,
        productName: productLeads.productName,
        role: productLeads.role,
        createdAt: productLeads.createdAt,
        assessmentId: productAssessments.id,
        totalScore: productAssessments.totalScore,
        scoreBand: productAssessments.scoreBand,
        emailStatus: productAssessments.emailStatus,
        completedAt: productAssessments.completedAt,
      })
      .from(productLeads)
      .leftJoin(productAssessments, eq(productLeads.id, productAssessments.leadId))
      .orderBy(productLeads.createdAt);

    return result as ProductLeadWithAssessment[];
  }

  async createWaitlistEmail(insertEmail: InsertWaitlistEmail): Promise<WaitlistEmail> {
    const result = await db.insert(waitlistEmails).values(insertEmail).returning();
    return result[0];
  }

  async getWaitlistEmails(): Promise<WaitlistEmail[]> {
    const result = await db.select().from(waitlistEmails).orderBy(waitlistEmails.createdAt);
    return result;
  }

  async createSkillsMapperLead(insertLead: InsertSkillsMapperLead): Promise<SkillsMapperLead> {
    const id = randomUUID();
    await db.insert(skillsMapperLeads).values({ ...insertLead, id });
    const result = await db.select().from(skillsMapperLeads).where(eq(skillsMapperLeads.id, id));
    return result[0];
  }

  async updateSkillsMapperLeadReport(id: string, reportHtml: string, emailStatus: string): Promise<void> {
    await db.update(skillsMapperLeads)
      .set({ reportHtml, emailStatus })
      .where(eq(skillsMapperLeads.id, id));
  }

  async getSkillsMapperLeads(): Promise<SkillsMapperLead[]> {
    const result = await db.select().from(skillsMapperLeads).orderBy(skillsMapperLeads.createdAt);
    return result;
  }

  async createComplianceWaitlistEntry(entry: InsertComplianceWaitlist): Promise<ComplianceWaitlistEntry> {
    const result = await db.insert(complianceWaitlist).values(entry).returning();
    return result[0];
  }

  async getComplianceWaitlistEntries(): Promise<ComplianceWaitlistEntry[]> {
    return db.select().from(complianceWaitlist).orderBy(complianceWaitlist.createdAt);
  }

  async createDemoRequest(request: InsertDemoRequest): Promise<DemoRequest> {
    const result = await db.insert(demoRequests).values(request).returning();
    if (!result[0]) {
      // Neon serverless driver sometimes returns empty array from .returning() —
      // fall back to fetching the just-inserted row by email
      const rows = await db.select().from(demoRequests).where(eq(demoRequests.email, request.email));
      const latest = rows[rows.length - 1];
      if (latest) return latest;
      throw new Error("Demo request insert failed");
    }
    return result[0];
  }

  async getDemoRequests(): Promise<DemoRequest[]> {
    return db.select().from(demoRequests).orderBy(demoRequests.createdAt);
  }

  async createAuthorityValueAssessment(assessment: InsertAuthorityValueAssessment): Promise<{ assessment: AuthorityValueAssessment; created: boolean }> {
    const insertion = await db
      .insert(authorityValueAssessments)
      .values(assessment)
      .onConflictDoNothing({ target: authorityValueAssessments.submissionKey })
      .execute();
    const existing = await this.getAuthorityValueAssessmentBySubmissionKey(assessment.submissionKey);
    if (!existing) throw new Error("Assessment could not be created or retrieved");
    return { assessment: existing, created: insertion.rowCount === 1 };
  }

  async getAuthorityValueAssessmentBySubmissionKey(key: string): Promise<AuthorityValueAssessment | undefined> {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(authorityValueAssessments)
      .where(eq(authorityValueAssessments.submissionKey, key));
    if (Number(count) === 0) return undefined;
    const records = await db.select().from(authorityValueAssessments).where(eq(authorityValueAssessments.submissionKey, key)).limit(1);
    return records[0];
  }

  async getAuthorityValueAssessmentById(id: string): Promise<AuthorityValueAssessment | undefined> {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(authorityValueAssessments)
      .where(eq(authorityValueAssessments.id, id));
    if (Number(count) === 0) return undefined;
    const records = await db.select().from(authorityValueAssessments).where(eq(authorityValueAssessments.id, id)).limit(1);
    return records[0];
  }

  async updateAuthorityValueAssessmentEmail(id: string, status: string): Promise<void> {
    const now = new Date();
    await db.update(authorityValueAssessments)
      .set({
        emailStatus: status,
        emailAttempts: sql`${authorityValueAssessments.emailAttempts} + 1`,
        lastEmailAttemptAt: now,
        lastEmailSentAt: status === "sent" ? now : undefined,
      })
      .where(eq(authorityValueAssessments.id, id));
  }

  async updateAuthorityValueAssessmentFollowUp(id: string, status: string): Promise<void> {
    await db.update(authorityValueAssessments)
      .set({ followUpStatus: status })
      .where(eq(authorityValueAssessments.id, id));
  }

  async getAuthorityValueAssessments(): Promise<AuthorityValueAssessment[]> {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(authorityValueAssessments);
    if (Number(count) === 0) return [];
    return db.select().from(authorityValueAssessments).orderBy(desc(authorityValueAssessments.createdAt));
  }

  async deleteAuthorityValueAssessment(id: string): Promise<void> {
    await db.delete(authorityValueAssessments).where(eq(authorityValueAssessments.id, id));
  }

  async deleteExpiredAuthorityValueAssessments(before: Date): Promise<void> {
    await db.delete(authorityValueAssessments).where(lt(authorityValueAssessments.createdAt, before));
  }
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private leads: Map<string, Lead>;
  private assessments: Map<string, Assessment>;
  private assessmentAnswers: Map<string, AssessmentAnswer>;
  private productLeads: Map<string, ProductLead>;
  private productAssessments: Map<string, ProductAssessment>;
  private productAssessmentAnswers: Map<string, ProductAssessmentAnswer>;
  private waitlistEmailsMap: Map<string, WaitlistEmail>;
  private demoRequestsMap: Map<string, DemoRequest>;

  constructor() {
    this.users = new Map();
    this.leads = new Map();
    this.assessments = new Map();
    this.assessmentAnswers = new Map();
    this.productLeads = new Map();
    this.productAssessments = new Map();
    this.productAssessmentAnswers = new Map();
    this.waitlistEmailsMap = new Map();
    this.demoRequestsMap = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async updateUserResetToken(username: string, token: string | null, expiry: Date | null): Promise<void> {
    const user = await this.getUserByUsername(username);
    if (user) {
      user.resetToken = token;
      user.resetTokenExpiry = expiry;
      this.users.set(user.id, user);
    }
  }

  async getUserByResetToken(token: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((user) => user.resetToken === token);
  }

  async updateUserPassword(username: string, hashedPassword: string): Promise<void> {
    const user = await this.getUserByUsername(username);
    if (user) {
      user.password = hashedPassword;
      user.resetToken = null;
      user.resetTokenExpiry = null;
      this.users.set(user.id, user);
    }
  }

  async createLead(insertLead: InsertLead): Promise<Lead> {
    const id = randomUUID();
    const lead: Lead = { 
      ...insertLead, 
      id, 
      createdAt: new Date(),
      website: insertLead.website ?? null,
      location: insertLead.location ?? null,
      howDidYouHear: insertLead.howDidYouHear ?? null
    };
    this.leads.set(id, lead);
    return lead;
  }

  async createAssessment(insertAssessment: InsertAssessment): Promise<Assessment> {
    const id = randomUUID();
    const assessment: Assessment = { 
      ...insertAssessment, 
      id, 
      completedAt: new Date(),
      emailStatus: insertAssessment.emailStatus || "pending"
    };
    this.assessments.set(id, assessment);
    return assessment;
  }

  async createAssessmentAnswers(insertAnswers: InsertAssessmentAnswer[]): Promise<AssessmentAnswer[]> {
    const answers: AssessmentAnswer[] = insertAnswers.map(answer => {
      const id = randomUUID();
      const assessmentAnswer: AssessmentAnswer = { 
        ...answer,
        id,
        selectedOption: answer.selectedOption ?? null,
        sliderValue: answer.sliderValue ?? null
      };
      this.assessmentAnswers.set(id, assessmentAnswer);
      return assessmentAnswer;
    });
    return answers;
  }

  async updateAssessmentEmailStatus(id: string, status: string): Promise<void> {
    const assessment = this.assessments.get(id);
    if (assessment) {
      assessment.emailStatus = status;
      this.assessments.set(id, assessment);
    }
  }

  async getLeadsWithAssessments(): Promise<LeadWithAssessment[]> {
    const result: LeadWithAssessment[] = [];
    const allLeads = Array.from(this.leads.values());
    const allAssessments = Array.from(this.assessments.values());
    
    for (const lead of allLeads) {
      const assessment = allAssessments.find((a) => a.leadId === lead.id);
      
      result.push({
        id: lead.id,
        firstName: lead.firstName,
        lastName: lead.lastName,
        email: lead.email,
        companyName: lead.companyName,
        role: lead.role,
        industry: lead.industry,
        companySize: lead.companySize,
        biggestChallenge: lead.biggestChallenge,
        website: lead.website,
        location: lead.location,
        howDidYouHear: lead.howDidYouHear,
        createdAt: lead.createdAt,
        assessmentId: assessment?.id ?? null,
        threatScore: assessment?.threatScore ?? null,
        moatScore: assessment?.moatScore ?? null,
        totalScore: assessment?.totalScore ?? null,
        scoreBand: assessment?.scoreBand ?? null,
        missionAlignment: assessment?.missionAlignment ?? null,
        organicLeadership: assessment?.organicLeadership ?? null,
        authenticEngagement: assessment?.authenticEngagement ?? null,
        tribalIdentity: assessment?.tribalIdentity ?? null,
        emailStatus: assessment?.emailStatus ?? null,
        completedAt: assessment?.completedAt ?? null,
      });
    }
    
    return result.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  async createProductLead(insertLead: InsertProductLead): Promise<ProductLead> {
    const id = randomUUID();
    const lead: ProductLead = { 
      ...insertLead, 
      id, 
      createdAt: new Date()
    };
    this.productLeads.set(id, lead);
    return lead;
  }

  async createProductAssessment(insertAssessment: InsertProductAssessment): Promise<ProductAssessment> {
    const id = randomUUID();
    const assessment: ProductAssessment = { 
      ...insertAssessment, 
      id, 
      completedAt: new Date(),
      emailStatus: insertAssessment.emailStatus || "pending"
    };
    this.productAssessments.set(id, assessment);
    return assessment;
  }

  async createProductAssessmentAnswers(insertAnswers: InsertProductAssessmentAnswer[]): Promise<ProductAssessmentAnswer[]> {
    const answers: ProductAssessmentAnswer[] = insertAnswers.map(answer => {
      const id = randomUUID();
      const assessmentAnswer: ProductAssessmentAnswer = { ...answer, id };
      this.productAssessmentAnswers.set(id, assessmentAnswer);
      return assessmentAnswer;
    });
    return answers;
  }

  async updateProductAssessmentEmailStatus(id: string, status: string): Promise<void> {
    const assessment = this.productAssessments.get(id);
    if (assessment) {
      assessment.emailStatus = status;
      this.productAssessments.set(id, assessment);
    }
  }

  async getProductLeadsWithAssessments(): Promise<ProductLeadWithAssessment[]> {
    const result: ProductLeadWithAssessment[] = [];
    const allLeads = Array.from(this.productLeads.values());
    const allAssessments = Array.from(this.productAssessments.values());
    
    for (const lead of allLeads) {
      const assessment = allAssessments.find((a) => a.leadId === lead.id);
      
      result.push({
        id: lead.id,
        firstName: lead.firstName,
        lastName: lead.lastName,
        email: lead.email,
        companyName: lead.companyName,
        productName: lead.productName,
        role: lead.role,
        createdAt: lead.createdAt,
        assessmentId: assessment?.id ?? null,
        totalScore: assessment?.totalScore ?? null,
        scoreBand: assessment?.scoreBand ?? null,
        emailStatus: assessment?.emailStatus ?? null,
        completedAt: assessment?.completedAt ?? null,
      });
    }
    
    return result.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  async createWaitlistEmail(insertEmail: InsertWaitlistEmail): Promise<WaitlistEmail> {
    const id = randomUUID();
    const waitlistEmail: WaitlistEmail = {
      ...insertEmail,
      id,
      source: insertEmail.source ?? "workshop-jan-2026",
      createdAt: new Date()
    };
    this.waitlistEmailsMap.set(id, waitlistEmail);
    return waitlistEmail;
  }

  async getWaitlistEmails(): Promise<WaitlistEmail[]> {
    return Array.from(this.waitlistEmailsMap.values()).sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  async createSkillsMapperLead(insertLead: InsertSkillsMapperLead): Promise<SkillsMapperLead> {
    const id = randomUUID();
    const lead: SkillsMapperLead = {
      ...insertLead,
      id,
      reportHtml: insertLead.reportHtml ?? null,
      emailStatus: insertLead.emailStatus || "pending",
      createdAt: new Date()
    };
    return lead;
  }

  async updateSkillsMapperLeadReport(_id: string, _reportHtml: string, _emailStatus: string): Promise<void> {}

  async getSkillsMapperLeads(): Promise<SkillsMapperLead[]> {
    return db.select().from(skillsMapperLeads).orderBy(skillsMapperLeads.createdAt);
  }

  async createComplianceWaitlistEntry(entry: InsertComplianceWaitlist): Promise<ComplianceWaitlistEntry> {
    const result = await db.insert(complianceWaitlist).values(entry).returning();
    return result[0];
  }

  async getComplianceWaitlistEntries(): Promise<ComplianceWaitlistEntry[]> {
    return db.select().from(complianceWaitlist).orderBy(complianceWaitlist.createdAt);
  }

  async createDemoRequest(request: InsertDemoRequest): Promise<DemoRequest> {
    const id = randomUUID();
    const dr: DemoRequest = {
      ...request,
      id,
      phone: request.phone ?? null,
      howFound: request.howFound ?? null,
      createdAt: new Date(),
    };
    this.demoRequestsMap.set(id, dr);
    return dr;
  }

  async getDemoRequests(): Promise<DemoRequest[]> {
    return Array.from(this.demoRequestsMap.values()).sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }
}

export const storage = new DatabaseStorage();
