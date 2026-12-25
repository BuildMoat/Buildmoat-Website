import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { getUncachableSendGridClient } from "./sendgrid";
import type { MailDataRequired } from "@sendgrid/helpers/classes/mail";
import { getStripeClient, getStripeWebhookSecret } from "./stripe";
import Stripe from "stripe";
import { insertLeadSchema, insertAssessmentSchema, insertAssessmentAnswerSchema, insertProductLeadSchema, insertWaitlistEmailSchema, insertComplianceWaitlistSchema, insertDemoRequestSchema, paidResourceOrders, smfDiagnosticSessions, smfDiagnosticLeads } from "@shared/schema";
import nodemailer from "nodemailer";
import { appendToWaitlistSheet, appendToDemoRequestSheet, appendToSMFDiagnosticSheet } from "./googleSheets";
import { db } from "./db";
import { eq, lt, and, sql } from "drizzle-orm";
import { postToSlack } from "./slack";
import { getScoreBand } from "@shared/assessmentQuestions";
import bcrypt from "bcryptjs";
import { createHash, createHmac, randomUUID, timingSafeEqual } from "crypto";
import "./types";
import OpenAI from "openai";
import sanitizeHtml from "sanitize-html";
import { authLimiter, publicFormLimiter } from "./rateLimiter";
import { RESOURCE_DEFINITIONS } from "@shared/resourceContent";
import {
  AUTHORITY_ASSESSMENT_PRIVACY_VERSION,
  evaluateAuthorityAssessment,
} from "@shared/authorityValueAssessment";
import { authorityAssessmentRequestSchema } from "./authorityAssessmentValidation";
import {
  publicAuthorityAssessmentResult,
  sendAuthorityAssessmentFounderNotice,
  sendAuthorityAssessmentReport,
} from "./authorityAssessmentMail";
import { createAuthorityAssessmentReport } from "./authorityAssessmentReport";

const subscribeSchema = z.object({
  email: z.string().email("Invalid email address")
});

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  honeypot: z.string().optional()
});

const waitlistSchema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().optional(),
  role: z.string().optional(),
  source: z.string().optional().default("workshop-jan-2026")
});

const downloadResourceSchema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().min(2, "Name is required"),
  company: z.string().min(1, "Company is required"),
  role: z.string().optional(),
  resourceId: z.string().min(1, "Resource ID is required")
});

const calculatorReportSchema = z.object({
  email: z.string().email("Invalid email address"),
  formData: z.object({
    companyName: z.string().min(2, "Company name is required"),
    aiSpend: z.number().min(0, "AI spend must be positive"),
    employeeCount: z.number().min(1, "Employee count is required"),
    usageRate: z.number().min(5).max(95),
    toolCount: z.number().min(1, "Tool count is required"),
    industry: z.string().min(1, "Industry is required")
  }),
  results: z.object({
    shelfwareCost: z.number(),
    adoptionRate: z.number(),
    costPerActiveUser: z.number(),
    fragmentation: z.string(),
    fragmentationColor: z.string(),
    tier: z.number(),
    tierLabel: z.string(),
    tierTitle: z.string(),
    tierDescription: z.string(),
    tierActions: z.array(z.string())
  })
});

const DOWNLOADABLE_RESOURCES: Record<string, { title: string; subtitle: string; filename: string }> = {
  ...Object.fromEntries(RESOURCE_DEFINITIONS.map((resource) => [
    resource.id,
    { title: resource.title, subtitle: resource.subtitle, filename: resource.pdfFilename },
  ])),
  "ai-anxiety-guide": {
    title: "Navigating AI Anxiety",
    subtitle: "A Practical Guide for Employees",
    filename: "BuildMoat_Employee_AI_Anxiety_Guide_1769795418536.pdf"
  },
  "ai-transformation-gap": {
    title: "The AI Transformation Gap",
    subtitle: "Why 2026 Is the Year of Execution, Not Experiments",
    filename: "BuildMoat_AI_Transformation_Gap_2026_(1)_1769795602735.pdf"
  },
  "persona-head-of-ai": {
    title: "Head of AI Pain Points",
    subtitle: "From Shelfware Shame to Strategic Success",
    filename: "BuildMoat_Persona_Head_of_AI.pdf"
  },
  "persona-change-director": {
    title: "Change Director Pain Points",
    subtitle: "Breaking Through Culture Inertia",
    filename: "BuildMoat_Persona_Change_Director.pdf"
  },
  "persona-vp-operations": {
    title: "VP Operations Pain Points",
    subtitle: "From Error Liability to Controlled Acceleration",
    filename: "BuildMoat_Persona_VP_Operations.pdf"
  },
  "persona-head-of-innovation": {
    title: "Head of Innovation Pain Points",
    subtitle: "Escaping Pilot Purgatory",
    filename: "BuildMoat_Persona_Head_of_Innovation.pdf"
  },
  "persona-risk-compliance": {
    title: "Risk & Compliance Lead Pain Points",
    subtitle: "From Prohibition to Participatory Governance",
    filename: "BuildMoat_Persona_Risk_Compliance_Lead.pdf"
  },
  "agent-governance-checklist": {
    title: "AI Agent Governance Checklist",
    subtitle: "20-Point Audit for AI Agent Deployment Readiness",
    filename: "agent-governance-checklist.pdf"
  },
  "ai-governance-checklist-uk-fs": {
    title: "AI Governance Checklist for UK Financial Services",
    subtitle: "37 control points mapped to FCA, PRA, and SM&CR requirements",
    filename: "BuildMoat_AI_Governance_Checklist_UK_FS.pdf"
  },
};

// Paid resources sold via Stripe.
// To add a new paid resource:
//   1. Drop the PDF into attached_assets/
//   2. Add an entry here with the Stripe Price ID from your dashboard
//   3. Add a matching card to client/src/pages/Resources.tsx paidDownloadables array
const PAID_RESOURCES: Record<string, {
  title: string;
  subtitle: string;
  displayPrice: string;
  pricePence: number;
  currency: string;
  stripePriceId: string;
  filename: string | null;
  filePath?: string;
  files?: Array<{ slug: string; filename: string; label: string; contentType: string }>;
}> = {
  "ai-accountability-starter-kit": {
    title: "AI Accountability Starter Kit",
    subtitle: "A practical governance pack for material AI-enabled workflows",
    displayPrice: "£495",
    pricePence: 49500,
    currency: "gbp",
    // Stripe uses different Price IDs in test and live mode. Keep the
    // development checkout tied to the seeded test catalog.
    stripePriceId: process.env.NODE_ENV === "production"
      ? "price_1U74qKGb3kIK2PzmybOrB8Zh"
      : "price_1U7Ai6K9tUD9PbV8Cj8xEYqk",
    filename: "BuildMoat_AI_Accountability_Starter_Kit.zip",
    filePath: "private/paid/ai-accountability-starter-kit",
    files: [
      { slug: "read-me", filename: "01-Read-Me-Start-Here.pdf", label: "01 Read Me / Start Here", contentType: "application/pdf" },
      { slug: "accountability-record-docx", filename: "02-AI-Use-Case-Accountability-Record.docx", label: "02 Accountability Record (DOCX)", contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
      { slug: "accountability-record-xlsx", filename: "02-AI-Use-Case-Accountability-Record.xlsx", label: "02 Accountability Record (XLSX)", contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
      { slug: "worked-example", filename: "02-AI-Use-Case-Accountability-Record-Worked-Example.pdf", label: "02 Worked Example", contentType: "application/pdf" },
      { slug: "autonomy-risk-matrix", filename: "03-AI-Autonomy-Risk-Matrix.pdf", label: "03 Autonomy Risk Matrix", contentType: "application/pdf" },
      { slug: "autonomy-workshop-deck", filename: "03-AI-Autonomy-Risk-Matrix-Workshop-Deck.pptx", label: "03 Autonomy Risk Matrix Workshop Deck", contentType: "application/vnd.openxmlformats-officedocument.presentationml.presentation" },
      { slug: "governance-raci", filename: "04-AI-Governance-RACI.xlsx", label: "04 AI Governance RACI", contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
      { slug: "change-control-docx", filename: "05-Material-AI-Change-Control-Template.docx", label: "05 Material AI Change-Control Template", contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
      { slug: "change-control-tracker", filename: "05-Material-AI-Change-Control-Tracker.xlsx", label: "05 Material AI Change-Control Tracker", contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
      { slug: "incident-runbook", filename: "06-AI-Incident-and-Intervention-Runbook.docx", label: "06 AI Incident and Intervention Runbook", contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
      { slug: "executive-mi-template", filename: "07-Executive-and-Board-MI-Template.pptx", label: "07 Executive and Board MI Template", contentType: "application/vnd.openxmlformats-officedocument.presentationml.presentation" },
      { slug: "executive-mi-data", filename: "07-Executive-and-Board-MI-Data-Template.xlsx", label: "07 Executive and Board MI Data Template", contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
      { slug: "implementation-plan", filename: "08-90-Day-Implementation-Plan.xlsx", label: "08 90-Day Implementation Plan", contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
      { slug: "implementation-guide", filename: "09-Implementation-Guide.pdf", label: "09 Implementation Guide", contentType: "application/pdf" },
    ],
  },
  "grc-career-course": {
    title: "AI-Proof Your GRC Career Course",
    subtitle: "Formalise Your AI Expertise and Build Market Authority",
    displayPrice: "£299",
    pricePence: 29900,
    currency: "gbp",
    stripePriceId: "price_1TQEe2Gb3kIK2PzmKB30RZVf",
    filename: "BuildMoat_GRC_Career_Course.pdf",
  },
  "grc-career-playbook": {
    title: "AI-Proof Your GRC Career Playbook",
    subtitle: "Your 12-Month Plan to Close the AI Gap",
    displayPrice: "£29",
    pricePence: 2900,
    currency: "gbp",
    stripePriceId: "price_1TQEe0Gb3kIK2PzmY4WUUsVC",
    filename: "BuildMoat-AI-Proof-Your-GRC-Career-Playbook_1777154807674.pdf",
  },
  "ai-literacy-toolkit": {
    title: "AI Literacy Toolkit",
    subtitle: "Essential AI Knowledge for GRC Professionals in UK Financial Services",
    displayPrice: "£49",
    pricePence: 4900,
    currency: "gbp",
    stripePriceId: "price_1TQEe0Gb3kIK2PzmGvfvcBMA",
    filename: "BuildMoat_AI_Literacy_Toolkit.pdf",
  },
  "smf16-smf17-playbook": {
    title: "The SMF16/SMF17 Regulatory Change Playbook",
    subtitle: "From FCA Publication to Closed Action Item",
    displayPrice: "£19.99",
    pricePence: 1999,
    currency: "gbp",
    stripePriceId: "price_1TQEe2Gb3kIK2PzmNbRfdxQ8",
    filename: "BuildMoat_SMF16_SMF17_Regulatory_Change_Playbook.pdf",
  },
  "reasonable-steps-evidence-pack": {
    title: "The Reasonable Steps Evidence Pack",
    subtitle: "Five Templates for SMF16/SMF17 Leaders",
    displayPrice: "£19.99",
    pricePence: 1999,
    currency: "gbp",
    stripePriceId: "price_1TQEe0Gb3kIK2PzmiLiUJQOF",
    filename: "BuildMoat_Reasonable_Steps_Evidence_Pack.pdf",
  },
  "sar-aml-quality-pack": {
    title: "The SAR & AML Case File Quality Pack",
    subtitle: "Narrative Quality Standards for MLROs",
    displayPrice: "£19.99",
    pricePence: 1999,
    currency: "gbp",
    stripePriceId: "price_1TQEe0Gb3kIK2PzmGWrGiOtZ",
    filename: "BuildMoat_SAR_AML_Case_File_Quality_Pack.pdf",
  },
  "smf-mlro-pain-point-library": {
    title: "The SMF16, SMF17 & MLRO Pain Point Library",
    subtitle: "Ten Structural Challenges for Senior Compliance Leaders",
    displayPrice: "£19.99",
    pricePence: 1999,
    currency: "gbp",
    stripePriceId: "price_1TQEe0Gb3kIK2PzmsMQ07d7X",
    filename: "BuildMoat_SMF16_SMF17_MLRO_Pain_Point_Library.pdf",
  },
};

const PAID_ACCESS_TTL_SECONDS = 60 * 60 * 24 * 7;

function createPaidAccessToken(sessionId: string, resourceId: string): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is required to issue paid download access");

  const payload = Buffer.from(JSON.stringify({
    sessionId,
    resourceId,
    expiresAt: Math.floor(Date.now() / 1000) + PAID_ACCESS_TTL_SECONDS,
  })).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

function verifyPaidAccessToken(token: string): { sessionId: string; resourceId: string } | null {
  const [payload, suppliedSignature] = token.split(".");
  const secret = process.env.SESSION_SECRET;
  if (!payload || !suppliedSignature || !secret) return null;

  const expectedSignature = createHmac("sha256", secret).update(payload).digest("base64url");
  const signatureMatches = suppliedSignature.length === expectedSignature.length &&
    timingSafeEqual(Buffer.from(suppliedSignature), Buffer.from(expectedSignature));
  if (!signatureMatches) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (
      typeof parsed.sessionId !== "string" ||
      typeof parsed.resourceId !== "string" ||
      typeof parsed.expiresAt !== "number" ||
      parsed.expiresAt < Math.floor(Date.now() / 1000)
    ) return null;
    return { sessionId: parsed.sessionId, resourceId: parsed.resourceId };
  } catch {
    return null;
  }
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (char) => map[char] || char);
}

// Helper function to subscribe email to Beehiiv newsletter
async function subscribeToNewsletter(email: string, source: string = "assessment"): Promise<{ success: boolean; error?: string }> {
  try {
    const apiKey = process.env.BEEHIIV_API_KEY;
    const publicationId = process.env.BEEHIIV_PUBLICATION_ID;

    if (!apiKey || !publicationId) {
      console.error("Beehiiv credentials not configured");
      return { success: false, error: "Newsletter service not configured" };
    }

    const beehiivResponse = await fetch(
      `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          reactivate_existing: false,
          send_welcome_email: true,
          utm_source: source,
          double_opt_in_override: "not_set"
        })
      }
    );

    if (!beehiivResponse.ok) {
      const errorData = await beehiivResponse.json();
      console.error("Beehiiv API error:", errorData);
      return { success: false, error: errorData.message || "Failed to subscribe" };
    }

    console.log(`Successfully subscribed ${email} to newsletter (source: ${source})`);
    return { success: true };
  } catch (error: any) {
    console.error("Newsletter subscription error:", error);
    return { success: false, error: error.message || "Unexpected error" };
  }
}

function getAssessmentEmailTemplate(
  firstName: string,
  threatScore: number,
  moatScore: number,
  companyName: string
): { subject: string; text: string; html: string } {
  // Determine urgency level based on combination of threat and MOAT scores
  const threatLevel = threatScore >= 76 ? "CRITICAL" : threatScore >= 51 ? "HIGH" : threatScore >= 26 ? "MODERATE" : "LOW";
  const moatLevel = moatScore >= 151 ? "LEADER" : moatScore >= 101 ? "STRONG" : moatScore >= 51 ? "EMERGING" : "NO FOUNDATION";
  
  const subject = `Your Assessment Results: Threat ${threatScore}/100 | MOAT ${moatScore}/200`;

  const text = `
Hi ${firstName},

Thank you for completing the AI Defensibility Assessment. Here are your results:

═══════════════════════════════════════
YOUR THREAT SCORE: ${threatScore}/100 (${threatLevel})
YOUR MOAT SCORE: ${moatScore}/200 (${moatLevel})
═══════════════════════════════════════

WHAT THIS MEANS:

Threat Score (${threatScore}/100):
${threatScore >= 76 ? "CRITICAL THREAT - Your business faces existential crisis. Emergency response needed." : threatScore >= 51 ? "HIGH THREAT - Serious vulnerability to AI disruption. Urgent action required." : threatScore >= 26 ? "MODERATE THREAT - Warning signs appearing. Action needed soon." : "LOW THREAT - Stable position, but stay vigilant."}

MOAT Score (${moatScore}/200):
${moatScore >= 151 ? "CATEGORY LEADER - Exceptional community moat. You've built something rare." : moatScore >= 101 ? "STRONG FOUNDATION - Significant community capabilities exist." : moatScore >= 51 ? "EMERGING POTENTIAL - Some community elements exist to build on." : "NO FOUNDATION - Starting from scratch with community building."}

YOUR 90-DAY ROADMAP:

${threatScore >= 51 && moatScore < 100 ? 
`1. EMERGENCY PRIORITY: You face high disruption threat with limited community defense.
   - Immediate strategic assessment needed
   - Begin identifying power users who could become advocates
   - Audit your roadmap for community-building opportunities

2. Consider booking a Defensibility Diagnostic to develop your emergency response plan.
` : threatScore < 51 && moatScore >= 100 ? 
`1. OPTIMIZE & EXPAND: You have good positioning - strengthen what works.
   - Document your community playbook
   - Expand leadership opportunities for power users
   - Continue building authentic engagement

2. Book a Defensibility Strategy Workshop to scale your advantages.
` : 
`1. BUILD YOUR FOUNDATION: Focus on creating systematic community advantages.
   - Identify shared beliefs that unite your customers
   - Create opportunities for customer-to-customer connection
   - Build tribal identity markers

2. Book a Defensibility Diagnostic to develop your strategic roadmap.
`}

BOOK YOUR DEFENSIBILITY DIAGNOSTIC:

Ready to build your defensible competitive moat? Book a comprehensive Defensibility Diagnostic where we'll analyze your specific situation and create a custom 90-day roadmap.

→ Book Your Defensibility Diagnostic: https://calendly.com/emekaogb/ai-defensibility-diagnostic

We help founder-led businesses like ${companyName} build AI-proof competitive advantages through strategic community design.

Best regards,
The Build Moat Team
https://buildmoat.co.uk
  `.trim();

  const html = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h1 style="color: #000; border-bottom: 3px solid #000; padding-bottom: 15px; margin-bottom: 25px;">
    Your Defensibility Assessment Results
  </h1>
  
  <p style="font-size: 16px; line-height: 1.6;">Hi ${escapeHtml(firstName)},</p>
  
  <p style="font-size: 16px; line-height: 1.6;">
    Thank you for completing the AI Defensibility Assessment. Here are your results:
  </p>
  
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 25px 0;">
    <div style="background: ${threatScore >= 76 ? '#ffe6e6' : threatScore >= 51 ? '#fff3e6' : threatScore >= 26 ? '#fffbcc' : '#e6f7e6'}; border-left: 5px solid ${threatScore >= 76 ? '#dc3545' : threatScore >= 51 ? '#fd7e14' : threatScore >= 26 ? '#ffc107' : '#28a745'}; padding: 20px;">
      <p style="text-transform: uppercase; font-size: 12px; margin: 0 0 5px 0; color: #666;">Threat Score</p>
      <h2 style="color: #000; margin: 0; font-size: 36px;">${threatScore}/100</h2>
      <p style="font-weight: bold; margin: 10px 0 0 0;">${threatLevel}</p>
    </div>
    <div style="background: ${moatScore >= 151 ? '#e6f7e6' : moatScore >= 101 ? '#e6f2ff' : moatScore >= 51 ? '#fffbcc' : '#ffe6e6'}; border-left: 5px solid ${moatScore >= 151 ? '#28a745' : moatScore >= 101 ? '#007bff' : moatScore >= 51 ? '#ffc107' : '#dc3545'}; padding: 20px;">
      <p style="text-transform: uppercase; font-size: 12px; margin: 0 0 5px 0; color: #666;">MOAT Score</p>
      <h2 style="color: #000; margin: 0; font-size: 36px;">${moatScore}/200</h2>
      <p style="font-weight: bold; margin: 10px 0 0 0;">${moatLevel}</p>
    </div>
  </div>
  
  <h3 style="color: #000; margin-top: 30px;">What This Means:</h3>
  
  <h4 style="color: #000; margin-top: 20px;">Threat Score (${threatScore}/100):</h4>
  <p style="font-size: 15px; line-height: 1.6;">
    ${threatScore >= 76 ? "<strong>CRITICAL THREAT</strong> - Your business faces existential crisis. Emergency response needed." : threatScore >= 51 ? "<strong>HIGH THREAT</strong> - Serious vulnerability to AI disruption. Urgent action required." : threatScore >= 26 ? "<strong>MODERATE THREAT</strong> - Warning signs appearing. Action needed soon." : "<strong>LOW THREAT</strong> - Stable position, but stay vigilant."}
  </p>
  
  <h4 style="color: #000; margin-top: 20px;">MOAT Score (${moatScore}/200):</h4>
  <p style="font-size: 15px; line-height: 1.6;">
    ${moatScore >= 151 ? "<strong>CATEGORY LEADER</strong> - Exceptional community moat. You've built something rare." : moatScore >= 101 ? "<strong>STRONG FOUNDATION</strong> - Significant community capabilities exist." : moatScore >= 51 ? "<strong>EMERGING POTENTIAL</strong> - Some community elements exist to build on." : "<strong>NO FOUNDATION</strong> - Starting from scratch with community building."}
  </p>
  
  <h3 style="color: #000; margin-top: 30px;">Your 90-Day Roadmap:</h3>
  <div style="background: #f5f5f5; padding: 20px; margin: 20px 0;">
    ${threatScore >= 51 && moatScore < 100 ? 
    `<p><strong>EMERGENCY PRIORITY:</strong> You face high disruption threat with limited community defense.</p>
     <ul style="line-height: 1.8;">
       <li>Immediate strategic assessment needed</li>
       <li>Begin identifying power users who could become advocates</li>
       <li>Audit your roadmap for community-building opportunities</li>
     </ul>` : threatScore < 51 && moatScore >= 100 ? 
    `<p><strong>OPTIMIZE & EXPAND:</strong> You have good positioning - strengthen what works.</p>
     <ul style="line-height: 1.8;">
       <li>Document your community playbook</li>
       <li>Expand leadership opportunities for power users</li>
       <li>Continue building authentic engagement</li>
     </ul>` : 
    `<p><strong>BUILD YOUR FOUNDATION:</strong> Focus on creating systematic community advantages.</p>
     <ul style="line-height: 1.8;">
       <li>Identify shared beliefs that unite your customers</li>
       <li>Create opportunities for customer-to-customer connection</li>
       <li>Build tribal identity markers</li>
     </ul>`}
  </div>
  
  <h3 style="color: #000; margin-top: 30px;">Ready to Build Your Moat?</h3>
  <p style="font-size: 15px; line-height: 1.6;">
    We help founder-led businesses like ${escapeHtml(companyName)} build AI-proof competitive advantages through strategic community design.
  </p>
  
  <div style="text-align: center; margin: 30px 0;">
    <a href="https://calendly.com/emekaogb/ai-defensibility-diagnostic" 
       style="display: inline-block; background: #000; color: #fff; padding: 15px 40px; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px;">
      Book Your Defensibility Diagnostic
    </a>
  </div>

  <hr style="margin: 40px 0; border: none; border-top: 1px solid #ddd;">
  
  <p style="color: #666; font-size: 14px;">
    Best regards,<br>
    <strong>The Build Moat Team</strong><br>
    <a href="https://buildmoat.co.uk" style="color: #000;">buildmoat.co.uk</a>
  </p>
</div>
  `.trim();

  return {
    subject,
    text,
    html
  };
}

function getProductAssessmentEmailTemplate(
  firstName: string,
  score: number,
  scoreBand: string,
  companyName: string,
  productName: string
): { subject: string; text: string; html: string } {
  const templates = {
    critical: {
      subject: `Your Product AI Risk Score: ${score}/60 - CRITICAL RISK`,
      intro: "Your product is almost entirely feature-based with minimal community infrastructure. AI will be able to replicate your core value proposition within months.",
      whatThisMeans: "Users view your product as a tool, not a community. Switching costs are low, and you're likely competing primarily on price or feature checklists. Competitors can clone features rapidly using AI, and you have no defensible moat beyond temporary technical advantages.",
      threats: [
        "Competitors can clone features rapidly using AI",
        "No defensible moat beyond temporary technical advantages",
        "High vulnerability to price competition",
        "User loyalty is transactional, not emotional",
        "Churn risk is high when alternatives emerge"
      ],
      actions: [
        "Stop the bleeding: Immediately audit Q3/Q4 roadmap - which features create user-to-user connections?",
        "Create quick wins: Add community layers to existing features (sharing, templates, peer benchmarks)",
        "Identify power users: Find your top 20 users and understand what makes them engaged",
        "Start conversations: Begin collecting stories about how users help each other",
        "Rethink metrics: Add community health metrics to your dashboard NOW"
      ],
      ctaText: "Book Your Defensibility Diagnostic",
      ctaLink: "https://calendly.com/emekaogb/ai-defensibility-diagnostic",
      urgency: "You need strategic intervention. The MOAT Framework™ implementation isn't optional-it's survival."
    },
    high: {
      subject: `Your Product AI Risk Score: ${score}/60 - HIGH RISK`,
      intro: "You have some collaborative features and perhaps early signs of community, but your core value proposition is still rooted in functionality.",
      whatThisMeans: "Users appreciate the product but don't identify strongly with it. You're vulnerable to well-funded competitors who can match features and add community. Community features exist but aren't core to your value proposition.",
      threats: [
        "Community features exist but aren't core to value prop",
        "Growth still depends heavily on paid acquisition",
        "Users could switch if offered better features or lower price",
        "Limited network effects - user growth doesn't compound value",
        "Community is an add-on, not the foundation"
      ],
      actions: [
        "Assess what's working: Identify which features drive user-to-user interaction - double down on these",
        "Create leadership pathways: Enable power users to mentor, curate, and contribute",
        "Build connection infrastructure: Make it easy for users to find similar users",
        "Shift storytelling: Start positioning community value in marketing, not just features",
        "Test MOAT sprints: Run 2-3 sprints using MOAT-enhanced user stories"
      ],
      ctaText: "Book Your Defensibility Diagnostic",
      ctaLink: "https://calendly.com/emekaogb/ai-defensibility-diagnostic",
      urgency: "You're at a turning point. Strategic focus on community now prevents crisis later."
    },
    moderate: {
      subject: `Your Product AI Risk Score: ${score}/60 - MODERATE RISK`,
      intro: "You've built meaningful community elements and users derive value from each other, not just features.",
      whatThisMeans: "However, you're still vulnerable if a competitor builds similar community on top of better features. Your users have some tribal identity, but it's not yet the primary reason they stay.",
      threats: [
        "Community exists but competes with features for priority",
        "Network effects are present but not maximized",
        "User-generated value is growing but inconsistent",
        "Some users are tribal, others are transactional",
        "Roadmap still has too many commodity features"
      ],
      actions: [
        "Accelerate what works: Find highest-engagement community features and scale them",
        "Measure community health: Track connection rate, contribution rate, leadership emergence",
        "Reduce feature parity focus: Cut 30% of competitor-matching from roadmap",
        "Strengthen identity markers: Create more ways users signal belonging",
        "Systematize MOAT thinking: Train entire product team on community-first development"
      ],
      ctaText: "Book Defensibility Strategy Workshop",
      ctaLink: "https://calendly.com/emekaogb/defensibility-strategy-workshop",
      urgency: "You're building right, but need to go deeper and faster. Competition is coming."
    },
    low: {
      subject: `Your Product AI Risk Score: ${score}/60 - LOW RISK (Defensible)`,
      intro: "Congratulations. Your product has transcended features and become a community-powered platform.",
      whatThisMeans: "Users stay because of the relationships, reputation, and identity they've built-not because of your feature set. You have genuine network effects where each user makes the product more valuable for everyone.",
      threats: [
        "Community is core to value proposition",
        "Strong network effects and organic growth",
        "Users identify tribally with your product",
        "Pricing power independent of features",
        "High switching costs (emotional, not technical)",
        "User-generated value compounds"
      ],
      actions: [
        "Protect what matters: Ensure new features strengthen community, never isolate users",
        "Expand the moat: Find adjacent use cases that deepen community bonds",
        "Empower leaders: Give your power users more tools to mentor and contribute",
        "Document patterns: Codify what makes your community work for future teams",
        "Stay vigilant: Even strong communities need cultivation and care"
      ],
      ctaText: "Share Your Playbook",
      ctaLink: "https://calendly.com/emekaogb/defensibility-strategy-workshop",
      urgency: "You've built something rare. Consider sharing your approach to help others."
    }
  };

  const bandKey = scoreBand === "Critical Risk" ? "critical" 
    : scoreBand === "High Risk" ? "high"
    : scoreBand === "Moderate Risk" ? "moderate"
    : "low";

  const template = templates[bandKey];

  const text = `
Hi ${firstName},

Thank you for completing the AI Commoditization Risk Assessment for ${productName}. Here are your results:

YOUR SCORE: ${score}/60
RISK LEVEL: ${scoreBand.toUpperCase()}

${template.intro}

WHAT THIS MEANS:
${template.whatThisMeans}

${bandKey === "low" ? "YOUR STRENGTHS:" : "KEY VULNERABILITIES:"}
${template.threats.map((t, i) => `${i + 1}. ${t}`).join('\n')}

${bandKey === "low" ? "MAINTENANCE PRIORITIES:" : "CRITICAL ACTIONS NEEDED:"}
${template.actions.map((a, i) => `${i + 1}. ${a}`).join('\n')}

${template.urgency}

READY TO BUILD YOUR PRODUCT MOAT?
We help product teams like yours at ${companyName} build AI-proof competitive advantages through strategic community design.

→ ${template.ctaText}: ${template.ctaLink}

Best regards,
Emeka
Founder, Build Moat
buildmoat.co.uk
  `.trim();

  const html = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h1 style="color: #000; border-bottom: 3px solid #000; padding-bottom: 15px; margin-bottom: 25px;">
    Your Product AI Risk Assessment Results
  </h1>
  
  <p style="font-size: 16px; line-height: 1.6;">Hi ${escapeHtml(firstName)},</p>
  
  <p style="font-size: 16px; line-height: 1.6;">
    Thank you for completing the AI Commoditization Risk Assessment for <strong>${escapeHtml(productName)}</strong>. Here are your results:
  </p>
  
  <div style="background: #f5f5f5; border-left: 5px solid #000; padding: 20px; margin: 25px 0;">
    <h2 style="color: #000; margin-top: 0;">YOUR SCORE: ${score}/60</h2>
    <p style="font-size: 18px; font-weight: bold; margin: 10px 0;">${scoreBand.toUpperCase()}</p>
  </div>
  
  <p style="font-size: 16px; line-height: 1.6;">
    ${template.intro}
  </p>
  
  <h3 style="color: #000; margin-top: 30px;">What This Means:</h3>
  <p style="font-size: 15px; line-height: 1.6;">
    ${template.whatThisMeans}
  </p>
  
  <h3 style="color: #000; margin-top: 30px;">${bandKey === "low" ? "Your Strengths:" : "Key Vulnerabilities:"}</h3>
  <ul style="font-size: 15px; line-height: 1.8;">
    ${template.threats.map(t => `<li>${t}</li>`).join('')}
  </ul>
  
  <h3 style="color: #000; margin-top: 30px;">${bandKey === "low" ? "Maintenance Priorities:" : "Critical Actions Needed:"}</h3>
  <ol style="font-size: 15px; line-height: 1.8;">
    ${template.actions.map(a => `<li>${a}</li>`).join('')}
  </ol>
  
  <div style="background: #fff3cd; border-left: 5px solid #ffc107; padding: 15px; margin: 25px 0;">
    <p style="font-weight: bold; margin: 0;">${template.urgency}</p>
  </div>
  
  <h3 style="color: #000; margin-top: 30px;">Ready to Build Your Product Moat?</h3>
  <p style="font-size: 15px; line-height: 1.6;">
    We help product teams like yours at ${escapeHtml(companyName)} build AI-proof competitive 
    advantages through strategic community design.
  </p>
  
  <div style="text-align: center; margin: 30px 0;">
    <a href="${template.ctaLink}" 
       style="display: inline-block; background: #000; color: #fff; padding: 15px 40px; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px;">
      ${template.ctaText}
    </a>
  </div>

  <hr style="margin: 40px 0; border: none; border-top: 1px solid #ddd;">
  
  <p style="color: #666; font-size: 14px;">
    Best regards,<br>
    <strong>Emeka</strong><br>
    Founder, Build Moat<br>
    <a href="https://buildmoat.co.uk" style="color: #000;">buildmoat.co.uk</a>
  </p>
</div>
  `.trim();

  return {
    subject: template.subject,
    text,
    html
  };
}

// Auth validation schemas
const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required")
});

const forgotPasswordSchema = z.object({
  username: z.string().min(1, "Username is required")
});

const resetPasswordSchema = z.object({
  token: z.string().min(1, "Reset token is required"),
  password: z.string().min(6, "Password must be at least 6 characters")
});

// Auth middleware
function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  const retentionSetting = process.env.AUTHORITY_ASSESSMENT_RETENTION_DAYS;
  const configuredAssessmentRetentionDays = retentionSetting ? Number(retentionSetting) : 730;
  if (Number.isInteger(configuredAssessmentRetentionDays) && configuredAssessmentRetentionDays >= 30 && configuredAssessmentRetentionDays <= 3650) {
    const purgeExpiredAuthorityAssessments = async () => {
      const cutoff = new Date(Date.now() - configuredAssessmentRetentionDays * 24 * 60 * 60 * 1000);
      try {
        await storage.deleteExpiredAuthorityValueAssessments(cutoff);
      } catch (error) {
        console.error("Authority assessment retention cleanup failed:", error instanceof Error ? error.message : "unknown error");
      }
    };
    void purgeExpiredAuthorityAssessments();
    const retentionTimer = setInterval(() => void purgeExpiredAuthorityAssessments(), 24 * 60 * 60 * 1000);
    retentionTimer.unref();
  }

  // Login endpoint
  app.post("/api/auth/login", authLimiter, async (req, res) => {
    try {
      const result = loginSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid credentials" });
      }

      const { username, password } = result.data;
      const user = await storage.getUserByUsername(username);

      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Set session data
      req.session.userId = user.id;
      req.session.username = user.username;

      // Save the session explicitly
      req.session.save((saveErr) => {
        if (saveErr) {
          console.error("Session save error:", saveErr);
          return res.status(500).json({ error: "Login failed" });
        }
        return res.json({ success: true, username: user.username });
      });
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({ error: "Login failed" });
    }
  });

  // Logout endpoint
  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.clearCookie("connect.sid");
      return res.json({ success: true });
    });
  });

  // Check session endpoint
  app.get("/api/auth/session", (req, res) => {
    // Prevent caching of session status
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    
    if (req.session && req.session.userId) {
      return res.json({ 
        authenticated: true, 
        username: req.session.username 
      });
    }
    return res.json({ authenticated: false });
  });

  // Forgot password endpoint
  app.post("/api/auth/forgot-password", authLimiter, async (req, res) => {
    try {
      const result = forgotPasswordSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Username is required" });
      }

      const { username } = result.data;
      const user = await storage.getUserByUsername(username);

      if (!user) {
        // Don't reveal that user doesn't exist
        return res.json({ success: true, message: "If the account exists, a reset email will be sent" });
      }

      const resetToken = randomUUID();
      const expiry = new Date(Date.now() + 3600000); // 1 hour from now

      await storage.updateUserResetToken(username, resetToken, expiry);

      // Send password reset email
      const { client: sgMail, fromEmail } = await getUncachableSendGridClient();

      const resetUrl = `${req.protocol}://${req.get('host')}/reset-password?token=${resetToken}`;

      const emailContent = {
        to: user.email,
        from: fromEmail,
        subject: "Password Reset - Build Moat Admin",
        text: `You requested a password reset. Click this link to reset your password: ${resetUrl}\n\nThis link expires in 1 hour.\n\nIf you didn't request this, please ignore this email.`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2>Password Reset Request</h2>
            <p>You requested a password reset for your Build Moat admin account.</p>
            <p>Click the button below to reset your password:</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetUrl}" style="background: #000; color: #fff; padding: 15px 40px; text-decoration: none; border-radius: 50px; font-weight: bold; display: inline-block;">
                Reset Password
              </a>
            </div>
            <p style="color: #666; font-size: 14px;">This link expires in 1 hour.</p>
            <p style="color: #666; font-size: 14px;">If you didn't request this, please ignore this email.</p>
          </div>
        `
      };

      await sgMail.send(emailContent);

      return res.json({ success: true, message: "If the account exists, a reset email will be sent" });
    } catch (error) {
      console.error("Forgot password error:", error);
      return res.status(500).json({ error: "Failed to process request" });
    }
  });

  // Reset password endpoint
  app.post("/api/auth/reset-password", authLimiter, async (req, res) => {
    try {
      const result = resetPasswordSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid request" });
      }

      const { token, password } = result.data;
      const user = await storage.getUserByResetToken(token);

      if (!user || !user.resetTokenExpiry) {
        return res.status(400).json({ error: "Invalid or expired reset token" });
      }

      if (new Date() > user.resetTokenExpiry) {
        return res.status(400).json({ error: "Reset token has expired" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      await storage.updateUserPassword(user.username, hashedPassword);

      return res.json({ success: true, message: "Password has been reset successfully" });
    } catch (error) {
      console.error("Reset password error:", error);
      return res.status(500).json({ error: "Failed to reset password" });
    }
  });

  // Newsletter subscription endpoint
  app.post("/api/newsletter/subscribe", publicFormLimiter, async (req, res) => {
    try {
      const result = subscribeSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid email address" 
        });
      }

      const { email } = result.data;
      
      // Use helper function to subscribe
      const subscriptionResult = await subscribeToNewsletter(email, "website_footer");
      
      if (!subscriptionResult.success) {
        return res.status(500).json({ 
          error: subscriptionResult.error || "Failed to subscribe. Please try again." 
        });
      }

      return res.json({ 
        success: true,
        message: "Successfully subscribed to The BuildMoat newsletter!" 
      });
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      return res.status(500).json({ 
        error: "An unexpected error occurred" 
      });
    }
  });

  // Contact form endpoint
  app.post("/api/contact", publicFormLimiter, async (req, res) => {
    try {
      const result = contactSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Please fill in all required fields correctly" 
        });
      }

      const { name, email, phone, subject, message, honeypot } = result.data;
      
      // Honeypot spam protection - reject if filled
      if (honeypot) {
        console.log("Spam submission blocked via honeypot");
        return res.status(400).json({ 
          error: "Invalid submission" 
        });
      }
      
      // Get SendGrid client
      const { client: sgMail, fromEmail } = await getUncachableSendGridClient();

      // Email 1: Notification to admin (hello@buildmoat.co.uk)
      const adminEmail = {
        to: "hello@buildmoat.co.uk",
        from: fromEmail, // Verified sender from SendGrid integration
        replyTo: email,
        subject: `[Contact Form] ${subject}`,
        text: `
New contact form submission from Build Moat website:

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Subject: ${subject}

Message:
${message}
        `.trim(),
        html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #000; border-bottom: 2px solid #000; padding-bottom: 10px;">New Contact Form Submission</h2>
  
  <div style="margin: 20px 0;">
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
    <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
    <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
  </div>
  
  <div style="margin: 20px 0;">
    <strong>Message:</strong>
    <div style="background: #f5f5f5; padding: 15px; border-left: 4px solid #000; margin-top: 10px;">
      ${escapeHtml(message).replace(/\n/g, '<br>')}
    </div>
  </div>
  
  <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
  <p style="color: #666; font-size: 12px;">This email was sent from the Build Moat contact form.</p>
</div>
        `.trim()
      };

      // Email 2: Confirmation to submitter
      const userConfirmationEmail = {
        to: email,
        from: fromEmail,
        subject: "We've received your message - Build Moat",
        text: `
Hi ${name},

Thank you for reaching out to Build Moat. We've received your message and will get back to you within 24 hours.

In the meantime, feel free to explore our resources:
- Take the AI Defensibility Assessment: https://buildmoat.co.uk/self-assessment
- Subscribe to The BuildMoat Newsletter: https://buildmoat.beehiiv.com

Best regards,
The Build Moat Team
hello@buildmoat.co.uk
        `.trim(),
        html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #000; border-bottom: 2px solid #000; padding-bottom: 10px;">Thank You for Contacting Us</h2>
  
  <p>Hi ${escapeHtml(name)},</p>
  
  <p>Thank you for reaching out to Build Moat. We've received your message and will get back to you within 24 hours.</p>
  
  <div style="background: #f5f5f5; padding: 15px; border-left: 4px solid #000; margin: 20px 0;">
    <strong>Your message:</strong><br>
    <em>${escapeHtml(subject)}</em>
  </div>
  
  <p>In the meantime, feel free to explore our resources:</p>
  <ul>
    <li><a href="https://buildmoat.co.uk/self-assessment" style="color: #000;">Take the AI Defensibility Assessment</a></li>
    <li><a href="https://buildmoat.beehiiv.com" style="color: #000;">Subscribe to The BuildMoat Newsletter</a></li>
  </ul>
  
  <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
  <p><strong>Best regards,</strong><br>
  The Build Moat Team<br>
  <a href="mailto:hello@buildmoat.co.uk" style="color: #000;">hello@buildmoat.co.uk</a></p>
</div>
        `.trim()
      };

      // Send both emails via SendGrid
      console.log("Sending contact form emails to admin and submitter...");
      const sendResults = await sgMail.send([adminEmail, userConfirmationEmail]);
      console.log("SendGrid response:", JSON.stringify(sendResults, null, 2));

      return res.json({ 
        success: true,
        message: "Message sent successfully!" 
      });
    } catch (error: any) {
      console.error("Contact form error:", error);
      
      // Log detailed SendGrid error if available
      if (error.response) {
        console.error("SendGrid error response:", error.response.body);
      }
      
      return res.status(500).json({ 
        error: "Failed to send message. Please try again or email us directly." 
      });
    }
  });

  // Platform inquiry form — sends form data to hello@buildmoat.co.uk
  app.post("/api/platform-inquiry", publicFormLimiter, async (req, res) => {
    try {
      const { name, email, firm, size, pain } = req.body;
      if (!name || !email || !firm || !size || !pain) {
        return res.status(400).json({ error: "All fields are required." });
      }

      const { client: sgMail, fromEmail } = await getUncachableSendGridClient();

      const emailContent = {
        to: "hello@buildmoat.co.uk",
        from: fromEmail,
        replyTo: email,
        subject: `[Platform Inquiry] ${name} — ${firm}`,
        text: `
New SM&CR assessment enquiry from the Platform page:

Name: ${name}
Email: ${email}
Firm: ${firm}
Firm size: ${size}
Primary pain point: ${pain}
        `.trim(),
        html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #000; border-bottom: 2px solid #000; padding-bottom: 10px;">New Platform Enquiry</h2>
  <div style="margin: 20px 0;">
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
    <p><strong>Firm:</strong> ${escapeHtml(firm)}</p>
    <p><strong>Firm size:</strong> ${escapeHtml(size)}</p>
    <p><strong>Primary pain point:</strong> ${escapeHtml(pain)}</p>
  </div>
  <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
  <p style="color: #666; font-size: 12px;">Submitted via the BuildMoat Platform page assessment form.</p>
</div>
        `.trim()
      };

      await sgMail.send(emailContent);
      return res.json({ success: true });
    } catch (error: any) {
      console.error("Platform inquiry email error:", error);
      if (error.response) {
        console.error("SendGrid error:", error.response.body);
      }
      return res.status(500).json({ error: "Failed to send enquiry. Please try again." });
    }
  });

  // Assessment submission endpoint (two-part assessment)
  app.post("/api/assessments", async (req, res) => {
    try {
      const assessmentSchema = z.object({
        lead: insertLeadSchema,
        threatAnswers: z.array(z.object({
          questionNumber: z.number().min(1).max(10),
          selectedOptionIndex: z.number().min(0).max(4),
          points: z.number().min(1).max(10)
        })),
        moatAnswers: z.array(z.object({
          questionNumber: z.number().min(11).max(30),
          sliderValue: z.number().min(1).max(10)
        }))
      });

      const result = assessmentSchema.safeParse(req.body);
      
      if (!result.success) {
        console.error("Assessment validation error:", result.error);
        return res.status(400).json({ 
          error: "Invalid assessment data" 
        });
      }

      const { lead, threatAnswers, moatAnswers } = result.data;

      // Verify all 10 threat questions are answered
      if (threatAnswers.length !== 10) {
        return res.status(400).json({ 
          error: "All 10 threat questions must be answered" 
        });
      }

      // Verify all 20 MOAT questions are answered
      if (moatAnswers.length !== 20) {
        return res.status(400).json({ 
          error: "All 20 MOAT questions must be answered" 
        });
      }

      // Import assessment questions for server-side validation
      const { threatQuestions, moatQuestions, getScoreBand } = await import("@shared/assessmentQuestions");

      // Validate threat answers
      const validatedThreatAnswers = threatAnswers.map(answer => {
        const question = threatQuestions.find(q => q.number === answer.questionNumber);
        
        if (!question || !question.options) {
          throw new Error(`Invalid threat question number: ${answer.questionNumber}`);
        }

        if (answer.selectedOptionIndex < 0 || answer.selectedOptionIndex >= question.options.length) {
          throw new Error(`Invalid option index for question ${answer.questionNumber}`);
        }

        const selectedOption = question.options[answer.selectedOptionIndex];
        
        return {
          questionNumber: answer.questionNumber,
          category: question.category,
          selectedOption: selectedOption.text,
          sliderValue: null,
          points: selectedOption.points
        };
      });

      // Validate MOAT answers
      const validatedMoatAnswers = moatAnswers.map(answer => {
        const question = moatQuestions.find(q => q.number === answer.questionNumber);
        
        if (!question) {
          throw new Error(`Invalid MOAT question number: ${answer.questionNumber}`);
        }

        if (answer.sliderValue < 1 || answer.sliderValue > 10) {
          throw new Error(`Invalid slider value for question ${answer.questionNumber}`);
        }
        
        return {
          questionNumber: answer.questionNumber,
          category: question.category,
          selectedOption: null,
          sliderValue: answer.sliderValue,
          points: answer.sliderValue
        };
      });

      // Calculate scores
      const threatScore = validatedThreatAnswers.reduce((sum, answer) => sum + answer.points, 0);
      const moatScore = validatedMoatAnswers.reduce((sum, answer) => sum + answer.points, 0);
      const totalScore = threatScore + moatScore; // Combined score out of 300
      const scoreBand = getScoreBand(threatScore, moatScore);

      // Calculate MOAT category scores
      const missionAlignment = validatedMoatAnswers
        .filter(a => a.category === "Mission Alignment")
        .reduce((sum, answer) => sum + answer.points, 0);
      
      const organicLeadership = validatedMoatAnswers
        .filter(a => a.category === "Organic Leadership")
        .reduce((sum, answer) => sum + answer.points, 0);
      
      const authenticEngagement = validatedMoatAnswers
        .filter(a => a.category === "Authentic Engagement")
        .reduce((sum, answer) => sum + answer.points, 0);
      
      const tribalIdentity = validatedMoatAnswers
        .filter(a => a.category === "Tribal Identity")
        .reduce((sum, answer) => sum + answer.points, 0);

      // Create lead in database
      const createdLead = await storage.createLead(lead);

      // Create assessment record with both scores and category breakdowns
      const assessment = await storage.createAssessment({
        leadId: createdLead.id,
        threatScore,
        moatScore,
        totalScore,
        scoreBand,
        missionAlignment,
        organicLeadership,
        authenticEngagement,
        tribalIdentity,
        emailStatus: "pending"
      });

      // Combine all answers for storage
      const allAnswers = [...validatedThreatAnswers, ...validatedMoatAnswers];
      const answerRecords = allAnswers.map(answer => ({
        assessmentId: assessment.id,
        questionNumber: answer.questionNumber,
        category: answer.category,
        selectedOption: answer.selectedOption,
        sliderValue: answer.sliderValue,
        points: answer.points
      }));

      await storage.createAssessmentAnswers(answerRecords);

      // Automatically subscribe to newsletter (non-blocking - don't fail assessment if this fails)
      subscribeToNewsletter(lead.email, "moat_assessment").catch(error => {
        console.error(`Failed to subscribe ${lead.email} to newsletter:`, error);
        // Continue with assessment - don't block on newsletter subscription failure
      });

      // Send email via SendGrid
      try {
        const { client: sgMail, fromEmail } = await getUncachableSendGridClient();

        const emailTemplate = getAssessmentEmailTemplate(
          lead.firstName,
          threatScore,
          moatScore,
          lead.companyName
        );

        // Email 1: Results to submitter
        const userResultsEmail = {
          to: lead.email,
          from: fromEmail,
          subject: emailTemplate.subject,
          text: emailTemplate.text,
          html: emailTemplate.html
        };

        // Email 2: Notification to admin (hello@buildmoat.co.uk) - CC functionality
        const adminNotificationEmail = {
          to: "hello@buildmoat.co.uk",
          from: fromEmail,
          subject: `[Defensibility Assessment] ${lead.firstName} ${lead.lastName} - Threat: ${threatScore}/100 | MOAT: ${moatScore}/200`,
          text: `
New Defensibility Assessment submission:

Lead Information:
- Name: ${lead.firstName} ${lead.lastName}
- Email: ${lead.email}
- Company: ${lead.companyName}
- Role: ${lead.role}
- Industry: ${lead.industry}
- Company Size: ${lead.companySize}
- Location: ${lead.location || "Not provided"}
- Website: ${lead.website || "Not provided"}

Assessment Results:
- Threat Score: ${threatScore}/100
- MOAT Score: ${moatScore}/200
- Combined Score Band: ${scoreBand.toUpperCase()}
- Email Status: sent

Biggest Challenge:
${lead.biggestChallenge}

How did they hear about us:
${lead.howDidYouHear || "Not provided"}

View full details in the admin dashboard: https://buildmoat.co.uk/admin
          `.trim(),
          html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #000; border-bottom: 2px solid #000; padding-bottom: 10px;">New Defensibility Assessment Submission</h2>
  
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0;">
    <div style="background: ${threatScore >= 76 ? '#ffe6e6' : threatScore >= 51 ? '#fff3e6' : '#fffbcc'}; padding: 15px; border-left: 4px solid ${threatScore >= 76 ? '#dc3545' : threatScore >= 51 ? '#fd7e14' : '#ffc107'};">
      <p style="margin: 0; font-size: 12px; text-transform: uppercase; color: #666;">Threat Score</p>
      <h3 style="margin: 5px 0 0 0;">${threatScore}/100</h3>
    </div>
    <div style="background: ${moatScore >= 151 ? '#e6f7e6' : moatScore >= 101 ? '#e6f2ff' : '#fffbcc'}; padding: 15px; border-left: 4px solid ${moatScore >= 151 ? '#28a745' : moatScore >= 101 ? '#007bff' : '#ffc107'};">
      <p style="margin: 0; font-size: 12px; text-transform: uppercase; color: #666;">MOAT Score</p>
      <h3 style="margin: 5px 0 0 0;">${moatScore}/200</h3>
    </div>
  </div>
  
  <div style="margin: 20px 0;">
    <h3>Lead Information</h3>
    <p><strong>Name:</strong> ${escapeHtml(lead.firstName)} ${escapeHtml(lead.lastName)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></p>
    <p><strong>Company:</strong> ${escapeHtml(lead.companyName)}</p>
    <p><strong>Role:</strong> ${escapeHtml(lead.role)}</p>
    <p><strong>Industry:</strong> ${escapeHtml(lead.industry)}</p>
    <p><strong>Company Size:</strong> ${escapeHtml(lead.companySize)}</p>
    <p><strong>Location:</strong> ${escapeHtml(lead.location || "Not provided")}</p>
    <p><strong>Website:</strong> ${lead.website ? `<a href="${escapeHtml(lead.website)}">${escapeHtml(lead.website)}</a>` : "Not provided"}</p>
  </div>
  
  <div style="margin: 20px 0;">
    <strong>Biggest Challenge:</strong>
    <div style="background: #f5f5f5; padding: 15px; border-left: 4px solid #000; margin-top: 10px;">
      ${escapeHtml(lead.biggestChallenge).replace(/\n/g, '<br>')}
    </div>
  </div>
  
  <div style="margin: 20px 0;">
    <p><strong>How did they hear about us:</strong> ${escapeHtml(lead.howDidYouHear || "Not provided")}</p>
  </div>
  
  <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
  <p><a href="https://buildmoat.co.uk/admin" style="color: #000; font-weight: bold;">View full details in admin dashboard →</a></p>
</div>
          `.trim()
        };

        // Send both emails
        await sgMail.send([userResultsEmail, adminNotificationEmail]);
        await storage.updateAssessmentEmailStatus(assessment.id, "sent");

        console.log(`Assessment emails sent: results to ${lead.email}, notification to hello@buildmoat.co.uk - Threat: ${threatScore}, MOAT: ${moatScore}`);
      } catch (emailError) {
        console.error("Failed to send assessment emails:", emailError);
        await storage.updateAssessmentEmailStatus(assessment.id, "failed");
      }

      return res.json({ 
        success: true,
        threatScore,
        moatScore
      });
    } catch (error) {
      console.error("Assessment submission error:", error);
      return res.status(500).json({ 
        error: "Failed to process assessment. Please try again." 
      });
    }
  });

  // Product Assessment submission endpoint
  app.post("/api/product-assessments", async (req, res) => {
    try {
      const productAssessmentSchema = z.object({
        lead: insertProductLeadSchema,
        answers: z.array(z.object({
          questionId: z.number().min(1).max(20),
          selectedOptionIndex: z.number().min(0).max(3)
        }))
      });

      const result = productAssessmentSchema.safeParse(req.body);
      
      if (!result.success) {
        console.error("Product assessment validation error:", result.error);
        return res.status(400).json({ 
          error: "Invalid assessment data" 
        });
      }

      const { lead, answers } = result.data;

      // Verify all 20 questions are answered exactly once
      const questionIds = answers.map(a => a.questionId);
      const uniqueQuestions = new Set(questionIds);
      
      if (uniqueQuestions.size !== 20 || questionIds.length !== 20) {
        return res.status(400).json({ 
          error: "All 20 questions must be answered exactly once" 
        });
      }

      // Verify question IDs are 1-20
      const expectedQuestions = new Set(Array.from({ length: 20 }, (_, i) => i + 1));
      const hasAllQuestions = Array.from(expectedQuestions).every(num => uniqueQuestions.has(num));
      
      if (!hasAllQuestions) {
        return res.status(400).json({ 
          error: "Invalid question IDs" 
        });
      }

      // Import product assessment questions for server-side validation
      const { productAssessmentQuestions, getProductScoreBand } = await import("@shared/productAssessmentQuestions");

      // Validate and recalculate scores server-side
      const validatedAnswers = answers.map(answer => {
        const question = productAssessmentQuestions.find(q => q.id === answer.questionId);
        
        if (!question) {
          throw new Error(`Invalid question ID: ${answer.questionId}`);
        }

        if (answer.selectedOptionIndex < 0 || answer.selectedOptionIndex >= question.options.length) {
          throw new Error(`Invalid option index for question ${answer.questionId}`);
        }

        const selectedOption = question.options[answer.selectedOptionIndex];
        
        return {
          questionNumber: answer.questionId,
          section: question.section,
          selectedOption: selectedOption.text,
          points: selectedOption.points
        };
      });

      // Calculate total score from validated answers
      const totalScore = validatedAnswers.reduce((sum, answer) => sum + answer.points, 0);
      const scoreBandObj = getProductScoreBand(totalScore);
      const scoreBand = scoreBandObj.name;

      // Create lead in database
      const createdLead = await storage.createProductLead(lead);

      // Create assessment record
      const assessment = await storage.createProductAssessment({
        leadId: createdLead.id,
        totalScore,
        scoreBand,
        emailStatus: "pending"
      });

      // Create assessment answers using validated data
      const answerRecords = validatedAnswers.map(answer => ({
        assessmentId: assessment.id,
        questionNumber: answer.questionNumber,
        section: answer.section,
        selectedOption: answer.selectedOption,
        points: answer.points
      }));

      await storage.createProductAssessmentAnswers(answerRecords);

      // Send email via SendGrid
      try {
        const { client: sgMail, fromEmail } = await getUncachableSendGridClient();

        const emailTemplate = getProductAssessmentEmailTemplate(
          lead.firstName,
          totalScore,
          scoreBand,
          lead.companyName,
          lead.productName
        );

        // Email 1: Results to submitter
        const userResultsEmail = {
          to: lead.email,
          from: fromEmail,
          subject: emailTemplate.subject,
          text: emailTemplate.text,
          html: emailTemplate.html
        };

        // Email 2: Notification to admin (hello@buildmoat.co.uk)
        const adminNotificationEmail = {
          to: "hello@buildmoat.co.uk",
          from: fromEmail,
          subject: `[Product Assessment] ${lead.firstName} ${lead.lastName} - Score: ${totalScore} (${scoreBand.toUpperCase()})`,
          text: `
New Product Assessment submission:

Lead Information:
- Name: ${lead.firstName} ${lead.lastName}
- Email: ${lead.email}
- Company: ${lead.companyName}
- Product: ${lead.productName}
- Role: ${lead.role}

Assessment Results:
- Total Score: ${totalScore}/60
- Risk Level: ${scoreBand.toUpperCase()}
- Email Status: sent

View full details in the admin dashboard: https://buildmoat.co.uk/admin
          `.trim(),
          html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #000; border-bottom: 2px solid #000; padding-bottom: 10px;">New Product Assessment Submission</h2>
  
  <div style="background: ${scoreBand === 'Low Risk' ? '#e6f7e6' : scoreBand === 'Moderate Risk' ? '#e6f2ff' : scoreBand === 'High Risk' ? '#fff3e6' : '#ffe6e6'}; padding: 15px; border-left: 4px solid ${scoreBand === 'Low Risk' ? '#28a745' : scoreBand === 'Moderate Risk' ? '#007bff' : scoreBand === 'High Risk' ? '#fd7e14' : '#dc3545'}; margin: 20px 0;">
    <h3 style="margin: 0 0 10px 0;">Score: ${totalScore}/60</h3>
    <p style="margin: 0; font-size: 18px; font-weight: bold;">${scoreBand.toUpperCase()}</p>
  </div>
  
  <div style="margin: 20px 0;">
    <h3>Lead Information</h3>
    <p><strong>Name:</strong> ${escapeHtml(lead.firstName)} ${escapeHtml(lead.lastName)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></p>
    <p><strong>Company:</strong> ${escapeHtml(lead.companyName)}</p>
    <p><strong>Product:</strong> ${escapeHtml(lead.productName)}</p>
    <p><strong>Role:</strong> ${escapeHtml(lead.role)}</p>
  </div>
  
  <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
  <p><a href="https://buildmoat.co.uk/admin" style="color: #000; font-weight: bold;">View full details in admin dashboard →</a></p>
</div>
          `.trim()
        };

        // Send both emails
        await sgMail.send([userResultsEmail, adminNotificationEmail]);
        await storage.updateProductAssessmentEmailStatus(assessment.id, "sent");

        console.log(`Product assessment emails sent: results to ${lead.email}, notification to admin - score ${totalScore}`);
      } catch (emailError) {
        console.error("Failed to send product assessment emails:", emailError);
        await storage.updateProductAssessmentEmailStatus(assessment.id, "failed");
      }

      return res.json({ 
        success: true,
        totalScore,
        scoreBand
      });
    } catch (error) {
      console.error("Product assessment submission error:", error);
      return res.status(500).json({ 
        error: "Failed to process product assessment. Please try again." 
        });
    }
  });

  // Direct (ungated) PDF download for reference material resources
  app.get("/api/resources/pdf/:resourceId", async (req, res) => {
    const { resourceId } = req.params;
    const ungatedPdfs: Record<string, { file: string; filename: string }> = {
      "new-economic-moats": {
        file: "attached_assets/BuildMoat_New_Economic_Moats.pdf",
        filename: "BuildMoat_New_Economic_Moats.pdf"
      }
    };
    const resource = ungatedPdfs[resourceId];
    if (!resource) return res.status(404).json({ error: "Resource not found" });
    const fs = await import("fs");
    const path = await import("path");
    const pdfPath = path.resolve(process.cwd(), resource.file);
    if (!fs.existsSync(pdfPath)) return res.status(404).json({ error: "File not found" });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${resource.filename}"`);
    fs.createReadStream(pdfPath).pipe(res);
  });

  // Admin dashboard endpoint - fetch all leads with assessment data (protected)
  app.get("/api/admin/leads", requireAuth, async (req, res) => {
    try {
      const leadsWithAssessments = await storage.getLeadsWithAssessments();
      return res.json(leadsWithAssessments);
    } catch (error) {
      console.error("Failed to fetch leads:", error);
      return res.status(500).json({ 
        error: "Failed to fetch leads data" 
      });
    }
  });

  // Product Assessment admin dashboard endpoint (protected)
  app.get("/api/admin/product-leads", requireAuth, async (req, res) => {
    try {
      const productLeadsWithAssessments = await storage.getProductLeadsWithAssessments();
      return res.json(productLeadsWithAssessments);
    } catch (error) {
      console.error("Failed to fetch product leads:", error);
      return res.status(500).json({ 
        error: "Failed to fetch product leads data" 
      });
    }
  });

  // Gated resource download endpoint
  app.post("/api/download-resource", publicFormLimiter, async (req, res) => {
    try {
      const result = downloadResourceSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: result.error.errors[0]?.message || "Invalid request" 
        });
      }

       const { email, name, company, role, resourceId } = result.data;

      // Validate resource exists
      const resource = DOWNLOADABLE_RESOURCES[resourceId];
      if (!resource) {
        return res.status(400).json({ error: "Invalid resource" });
      }
       const isReferenceMaterial = RESOURCE_DEFINITIONS.some((resourceDefinition) => resourceDefinition.id === resourceId);
       if (isReferenceMaterial && !role?.trim()) {
         return res.status(400).json({ error: "Job title or role is required" });
       }

      // Save to database (using waitlist table with resource-specific source)
      const waitlistEntry = await storage.createWaitlistEmail({ 
        email, 
        name, 
        role: role || company,
        source: `download-${resourceId}` 
      });
      console.log(`Resource download request saved: ${email} for ${resourceId} (company: ${company}, role: ${role || "not provided"})`);

      // Add to Google Sheets (non-blocking)
      appendToWaitlistSheet(email, `download-${resourceId}`, name, company).catch(err => {
        console.error("Google Sheets append failed:", err);
      });

      // Send email with resource via SendGrid
      try {
        const { client: sgMail, fromEmail } = await getUncachableSendGridClient();

        // Read the PDF file and convert to base64
        const fs = await import("fs");
        const path = await import("path");
        
        // Determine the PDF path based on resourceId
        const pdfPaths: Record<string, string> = {
          "ai-anxiety-guide": "attached_assets/BuildMoat_Employee_AI_Anxiety_Guide_1769795418536.pdf",
          "ai-transformation-gap": "attached_assets/BuildMoat_AI_Transformation_Gap_2026_(1)_1769795602735.pdf",
          "persona-head-of-ai": "attached_assets/BuildMoat_Persona_Head_of_AI.pdf",
          "persona-change-director": "attached_assets/BuildMoat_Persona_Change_Director.pdf",
          "persona-vp-operations": "attached_assets/BuildMoat_Persona_VP_Operations.pdf",
          "persona-head-of-innovation": "attached_assets/BuildMoat_Persona_Head_of_Innovation.pdf",
          "persona-risk-compliance": "attached_assets/BuildMoat_Persona_Risk_Compliance_Lead.pdf",
          "agent-governance-checklist": "attached_assets/agent-governance-checklist.pdf",
          "ai-governance-checklist-uk-fs": "attached_assets/BuildMoat_AI_Governance_Checklist_UK_FS.pdf",
          ...Object.fromEntries(RESOURCE_DEFINITIONS.map((resource) => [
            resource.id,
            `attached_assets/${resource.pdfFilename}`,
          ])),
        };
        
        const pdfPath = path.resolve(process.cwd(), pdfPaths[resourceId]);
        
        // Check if PDF file exists
        if (!fs.existsSync(pdfPath)) {
          console.error(`PDF file not found: ${pdfPath}`);
          return res.status(500).json({ 
            error: "Resource file not available. Please contact support." 
          });
        }
        
        const pdfBuffer = fs.readFileSync(pdfPath);
        const pdfBase64 = pdfBuffer.toString("base64");

        // Email to user with PDF attachment
        const userEmail = {
          to: email,
          from: { email: fromEmail, name: "Emeka @ BuildMoat" },
          subject: `Your Resource: ${resource.title}`,
          text: `Hi ${name},\n\nThank you for your interest in "${resource.title}: ${resource.subtitle}".\n\nYour PDF is attached to this email.\n\nIf you have questions about AI adoption or want to learn more about how BuildMoat helps enterprise teams close the AI adoption gap, visit buildmoat.co.uk or reply to this email.\n\nBest,\nEmeka\nBuildMoat`,
          html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px;">
    <h1 style="font-size: 24px; font-weight: bold; margin: 0;">BuildMoat</h1>
  </div>
  
  <p style="font-size: 16px;">Hi ${escapeHtml(name)},</p>
  
  <p style="font-size: 16px;">Thank you for your interest in <strong>"${escapeHtml(resource.title)}: ${escapeHtml(resource.subtitle)}"</strong>.</p>
  
  <p style="font-size: 16px;">Your PDF is attached to this email.</p>
  
  <div style="background-color: #f5f5f5; padding: 20px; margin: 30px 0;">
    <p style="margin: 0; font-size: 14px;"><strong>Want to close the AI adoption gap at ${escapeHtml(company)}?</strong></p>
    <p style="margin: 10px 0 0 0; font-size: 14px;">Book a free 30-minute assessment to diagnose your AI adoption challenges and get personalized recommendations.</p>
    <a href="https://calendly.com/emekaogb/30min" style="display: inline-block; background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; margin-top: 15px; font-weight: 500;">Book Your Assessment</a>
  </div>
  
  <p style="font-size: 16px;">Best,<br>Emeka<br>BuildMoat</p>
  
  <div style="border-top: 1px solid #e5e5e5; padding-top: 20px; margin-top: 30px;">
    <p style="font-size: 12px; color: #666;">BuildMoat | Human infrastructure for AI adoption<br>
    <a href="https://buildmoat.co.uk" style="color: #666;">buildmoat.co.uk</a> | <a href="mailto:hello@buildmoat.co.uk" style="color: #666;">hello@buildmoat.co.uk</a></p>
  </div>
</body>
</html>`,
          attachments: [
            {
              content: pdfBase64,
              filename: resource.filename,
              type: "application/pdf",
              disposition: "attachment"
            }
          ]
        };

        // Admin notification email
        const adminEmail = {
          to: "hello@buildmoat.co.uk",
          from: fromEmail,
          subject: `[Resource Download] ${name} - ${resource.title}`,
           text: `New resource download request:\n\nResource: ${resource.title}\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nRole: ${role || "Not provided"}\nTimestamp: ${new Date().toISOString()}`,
          html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; padding: 20px;">
  <h2 style="color: #000; border-bottom: 2px solid #000; padding-bottom: 10px;">New Resource Download</h2>
  <p><strong>Resource:</strong> ${escapeHtml(resource.title)}</p>
  <p><strong>Name:</strong> ${escapeHtml(name)}</p>
  <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
  <p><strong>Company:</strong> ${escapeHtml(company)}</p>
  <p><strong>Role:</strong> ${escapeHtml(role || "Not provided")}</p>
  <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
</body>
</html>`
        };

        await sgMail.send([userEmail, adminEmail]);
        console.log(`Resource email sent: ${resource.title} to ${email}, notification to admin`);

      } catch (emailError) {
        console.error("Failed to send resource email:", emailError);
        return res.status(500).json({ 
          error: "Failed to send the resource. Please try again or contact support." 
        });
      }

      return res.json({ 
        success: true, 
        message: "Resource sent to your email!" 
      });

    } catch (error) {
      console.error("Download resource error:", error);
      return res.status(500).json({ 
        error: "Failed to process request. Please try again." 
      });
    }
  });

  // AI Consumption Gap Calculator report endpoint
  app.post("/api/calculator-report", async (req, res) => {
    try {
      const validationResult = calculatorReportSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: validationResult.error.errors[0]?.message || "Invalid request" 
        });
      }

      const { email, formData, results } = validationResult.data;

      // Save to database using waitlist table with calculator-specific source
      await storage.createWaitlistEmail({
        email,
        name: formData.companyName,
        role: `${formData.industry} | ${formData.employeeCount} employees`,
        source: "calculator-report"
      });
      console.log(`Calculator report request saved: ${email} for ${formData.companyName}`);

      // Add to Google Sheets
      try {
        await appendToWaitlistSheet(email, formData.companyName, `${formData.industry} | ${formData.employeeCount} employees`);
        console.log(`Added ${email} to Google Sheet (calculator)`);
      } catch (sheetError) {
        console.error("Failed to add to Google Sheet:", sheetError);
      }

      // Send email with calculator report via SendGrid
      try {
        const { client: sgMail, fromEmail } = await getUncachableSendGridClient();

        const formatCurrency = (amount: number) => {
          return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
          }).format(amount);
        };

        // Email to user with report
        const userEmail = {
          to: email,
          from: { email: fromEmail, name: "Emeka @ BuildMoat" },
          subject: `Your AI Consumption Gap Analysis - ${formData.companyName}`,
          text: `Hi,\n\nThank you for using the AI Consumption Gap Calculator.\n\nYour Results for ${formData.companyName}:\n- Shelfware Cost: ${formatCurrency(results.shelfwareCost)}\n- Adoption Rate: ${results.adoptionRate}%\n- Tool Fragmentation: ${results.fragmentation}\n- Cost per Active User: ${formatCurrency(results.costPerActiveUser)}\n\nRecommendation: ${results.tierTitle}\n\n${results.tierDescription}\n\nNext Steps:\n${results.tierActions.map((a: string) => `- ${a}`).join('\n')}\n\nBook a free 30-minute assessment to discuss your results: https://calendly.com/emekaogb/30min\n\nBest,\nEmeka\nBuildMoat`,
          html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px;">
    <h1 style="font-size: 24px; font-weight: bold; margin: 0;">BuildMoat</h1>
  </div>
  
  <h2 style="font-size: 28px; margin-bottom: 10px;">AI Consumption Gap Analysis</h2>
  <p style="font-size: 16px; color: #666; margin-bottom: 30px;">${escapeHtml(formData.companyName)}</p>
  
  <div style="background-color: #f5f5f5; padding: 24px; margin-bottom: 30px;">
    <h3 style="font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #666; margin-bottom: 20px;">Your Results</h3>
    
    <div style="display: grid; gap: 16px;">
      <div style="background: white; padding: 16px; border-left: 4px solid #dc2626;">
        <p style="font-size: 12px; color: #666; margin: 0 0 4px 0; text-transform: uppercase;">Shelfware Cost</p>
        <p style="font-size: 28px; font-weight: bold; color: #dc2626; margin: 0;">${formatCurrency(results.shelfwareCost)}</p>
      </div>
      
      <div style="background: white; padding: 16px; border-left: 4px solid #ea580c;">
        <p style="font-size: 12px; color: #666; margin: 0 0 4px 0; text-transform: uppercase;">Adoption Rate</p>
        <p style="font-size: 28px; font-weight: bold; color: #ea580c; margin: 0;">${results.adoptionRate}%</p>
      </div>
      
      <div style="background: white; padding: 16px; border-left: 4px solid #000;">
        <p style="font-size: 12px; color: #666; margin: 0 0 4px 0; text-transform: uppercase;">Tool Fragmentation</p>
        <p style="font-size: 28px; font-weight: bold; margin: 0;">${escapeHtml(results.fragmentation)}</p>
      </div>
      
      <div style="background: white; padding: 16px; border-left: 4px solid #000;">
        <p style="font-size: 12px; color: #666; margin: 0 0 4px 0; text-transform: uppercase;">Cost per Active User</p>
        <p style="font-size: 28px; font-weight: bold; margin: 0;">${formatCurrency(results.costPerActiveUser)}</p>
      </div>
    </div>
  </div>
  
  <div style="border: 2px solid #000; padding: 24px; margin-bottom: 30px;">
    <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 2px; color: #666; margin-bottom: 8px;">${escapeHtml(results.tierLabel)}</p>
    <h3 style="font-size: 24px; font-weight: bold; margin-bottom: 16px;">${escapeHtml(results.tierTitle)}</h3>
    <p style="color: #666; margin-bottom: 20px;">${escapeHtml(results.tierDescription)}</p>
    
    <p style="font-weight: 600; margin-bottom: 12px;">Recommended Actions:</p>
    <ul style="margin: 0; padding-left: 20px;">
      ${results.tierActions.map((action: string) => `<li style="margin-bottom: 8px;">${escapeHtml(action)}</li>`).join('')}
    </ul>
  </div>
  
  <div style="background-color: #000; color: #fff; padding: 24px; text-align: center; margin-bottom: 30px;">
    <h3 style="margin: 0 0 12px 0;">Ready to close your adoption gap?</h3>
    <p style="margin: 0 0 20px 0; color: #ccc;">Book a free 30-minute assessment to discuss your results.</p>
    <a href="https://calendly.com/emekaogb/30min" style="display: inline-block; background-color: #fff; color: #000; padding: 12px 24px; text-decoration: none; font-weight: 600;">Book Your Assessment</a>
  </div>
  
  <p style="font-size: 16px;">Best,<br>Emeka<br>BuildMoat</p>
  
  <div style="border-top: 1px solid #e5e5e5; padding-top: 20px; margin-top: 30px;">
    <p style="font-size: 12px; color: #666;">BuildMoat | Human infrastructure for AI adoption<br>
    <a href="https://buildmoat.co.uk" style="color: #666;">buildmoat.co.uk</a> | <a href="mailto:hello@buildmoat.co.uk" style="color: #666;">hello@buildmoat.co.uk</a></p>
  </div>
</body>
</html>
          `
        };

        // Admin notification email
        const adminEmail = {
          to: "hello@buildmoat.co.uk",
          from: { email: fromEmail, name: "BuildMoat System" },
          subject: `Calculator Report Request: ${formData.companyName}`,
          text: `New calculator report request:\n\nCompany: ${formData.companyName}\nEmail: ${email}\nIndustry: ${formData.industry}\nAI Spend: ${formatCurrency(formData.aiSpend)}\nEmployees: ${formData.employeeCount}\nUsage Rate: ${formData.usageRate}%\nTools: ${formData.toolCount}\n\nResults:\n- Shelfware Cost: ${formatCurrency(results.shelfwareCost)}\n- Adoption Rate: ${results.adoptionRate}%\n- Fragmentation: ${results.fragmentation}\n- Cost per User: ${formatCurrency(results.costPerActiveUser)}\n- Tier: ${results.tierLabel}`,
          html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; padding: 20px;">
  <h2 style="margin-bottom: 20px;">New Calculator Report Request</h2>
  
  <table style="border-collapse: collapse; width: 100%; max-width: 500px;">
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Company</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(formData.companyName)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Email</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(email)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Industry</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(formData.industry)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>AI Spend</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${formatCurrency(formData.aiSpend)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Employees</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${formData.employeeCount}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Usage Rate</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${formData.usageRate}%</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Tools</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${formData.toolCount}</td></tr>
  </table>
  
  <h3 style="margin-top: 30px;">Results</h3>
  <table style="border-collapse: collapse; width: 100%; max-width: 500px;">
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Shelfware Cost</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee; color: #dc2626;">${formatCurrency(results.shelfwareCost)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Adoption Rate</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${results.adoptionRate}%</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Fragmentation</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(results.fragmentation)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Cost per User</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${formatCurrency(results.costPerActiveUser)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Tier</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(results.tierLabel)}</td></tr>
  </table>
</body>
</html>
          `
        };

        await sgMail.send([userEmail, adminEmail]);
        console.log(`Calculator report sent to ${email}, notification to admin`);

      } catch (emailError) {
        console.error("Failed to send calculator report email:", emailError);
        return res.status(500).json({ 
          error: "Failed to send report. Please try again or contact support." 
        });
      }

      return res.json({ 
        success: true, 
        message: "Report sent to your email!" 
      });

    } catch (error) {
      console.error("Calculator report error:", error);
      return res.status(500).json({ 
        error: "Failed to process request. Please try again." 
      });
    }
  });

  // AI Skills Mapper endpoint
  app.post("/api/skills-mapper", async (req, res) => {
    try {
      const skillsMapperSchema = z.object({
        fullName: z.string().min(1, "Full name is required"),
        email: z.string().email("Invalid email"),
        jobTitle: z.string().min(1, "Job title is required"),
        company: z.string().min(1, "Company is required"),
        roleType: z.string().min(1, "Role type is required"),
        teamSize: z.string().min(1, "Team size is required"),
        aiUsage: z.string().min(1, "AI usage level is required"),
        tasksAndTools: z.string().min(1, "Tasks and tools are required"),
        aiChallenge: z.string().min(1, "AI challenge is required"),
        urgency: z.string().min(1, "Urgency is required"),
      });

      const validation = skillsMapperSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ error: validation.error.errors[0]?.message || "Invalid request" });
      }

      const data = validation.data;

      const openaiApiKey = process.env.OPENAI_API_KEY;
      if (!openaiApiKey) {
        console.error("AI Skills Mapper unavailable: OPENAI_API_KEY is not set");
        return res.status(503).json({ error: "The AI Skills Mapper is not configured: OPENAI_API_KEY is not set." });
      }

      const lead = await storage.createSkillsMapperLead({
        ...data,
        reportHtml: null,
        emailStatus: "pending",
      });
      const leadId = lead?.id;
      console.log(`Skills mapper lead saved: ${data.email} (id: ${leadId})`);

      appendToWaitlistSheet(data.email, "ai-skills-mapper", data.fullName, `${data.jobTitle} @ ${data.company}`).catch(err => {
        console.error("Google Sheets append failed:", err);
      });

      try {
        const apiKey = process.env.BEEHIIV_API_KEY;
        const publicationId = process.env.BEEHIIV_PUBLICATION_ID;
        if (apiKey && publicationId) {
          const beehiivRes = await fetch(`https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              email: data.email,
              reactivate_existing: true,
              send_welcome_email: false,
              custom_fields: [
                { name: "job_title", value: data.jobTitle },
                { name: "role_type", value: data.roleType },
                { name: "team_size", value: data.teamSize },
                { name: "ai_usage", value: data.aiUsage },
                { name: "ai_challenge", value: data.aiChallenge },
                { name: "urgency", value: data.urgency },
              ],
            }),
          });
          const beehiivData = await beehiivRes.json();
          if (beehiivRes.ok) {
            console.log(`Beehiiv subscription added for ${data.email}:`, JSON.stringify(beehiivData));
          } else {
            console.error(`Beehiiv API error (${beehiivRes.status}) for ${data.email}:`, JSON.stringify(beehiivData));
          }
        } else {
          console.warn("Beehiiv API key or publication ID not configured");
        }
      } catch (beehiivError) {
        console.error("Beehiiv subscription failed:", beehiivError);
      }

      let reportHtml = "";
      try {
        const openai = new OpenAI({
          apiKey: openaiApiKey,
          baseURL: "https://api.openai.com/v1",
        });

        const prompt = `You are a specialist AI adoption advisor at BuildMoat, focused exclusively on UK financial services GRC (Governance, Risk and Compliance) professionals. Your expertise covers FCA regulatory frameworks, SMCR accountability, AML/financial crime compliance, operational resilience, and the practical application of AI within regulated financial institutions.

Generate a personalized AI Skills Development Report for the following GRC professional:

Name: ${data.fullName}
Job Title: ${data.jobTitle}
Company: ${data.company}
Role Type: ${data.roleType}
Team Size: ${data.teamSize}
Current AI Usage: ${data.aiUsage}
Key Tasks & Tools: ${data.tasksAndTools}
Biggest AI Challenge: ${data.aiChallenge}
Urgency: ${data.urgency}

IMPORTANT CONTEXT — write every section through a GRC lens:
- Reference real FCA regulatory obligations where relevant (SMCR, Consumer Duty, PS7/24, operational resilience, AML/CTF, SYSC rules)
- For SMF16/CCO or SMF17/MLRO roles, call out personal accountability obligations explicitly
- AI opportunities must be grounded in actual GRC workflows: regulatory change tracking, policy drafting, SAR narrative quality, KYC/CDD automation, horizon scanning, board reporting, evidence pack creation, thematic review preparation
- Skills gaps must reflect what a GRC professional in UK financial services actually needs — not generic AI literacy
- Flag where AI introduces new regulatory risk (model risk, explainability obligations, FCA scrutiny of automated decisions) alongside the opportunity
- Recommended tools and resources must be appropriate for a regulated environment (not just general productivity AI)
- 30-day plan must be practical within a compliance function — account for governance approval cycles, senior stakeholder sign-off, and regulatory sensitivity

Create a comprehensive, actionable HTML report with these sections. Use clean HTML with inline styles. Do NOT include <html>, <head>, or <body> tags — just the content divs.

1. AI Readiness Score (0-100 based on their inputs, with a visual progress bar styled in black; include a one-line interpretation of the score)
2. GRC Context Assessment (2-3 paragraphs analyzing their AI maturity specifically within a compliance function — reference their role type, team size, and the regulatory environment they operate in)
3. Role-Specific AI Opportunities (5 specific AI use cases directly mapped to their job title, tasks, and tools — each with: the use case name, how it applies to their workflow, expected compliance impact, and any regulatory considerations to manage)
4. Skills Gap Analysis (4-5 skills they need to develop as a GRC professional adopting AI — label each Critical/High/Medium and explain why it matters in a regulated context)
5. 30-Day Quick Start Plan (week-by-week, written for a compliance function: practical actions that respect governance processes, include stakeholder engagement steps, and produce defensible evidence of responsible AI adoption)
6. Recommended Tools and Resources (4-5 specific resources — include at least one relevant to UK regulatory guidance on AI, and recommend the most relevant BuildMoat products by name with direct links. Available BuildMoat resources at https://buildmoat.co.uk/resources:
   - AI Literacy Toolkit (https://buildmoat.co.uk/resources/products/ai-literacy-toolkit) — foundational AI knowledge for GRC professionals
   - AI-Proof Your GRC Career Playbook (https://buildmoat.co.uk/resources/products/grc-career-playbook) — 12-month plan to close AI gaps and advance career
   - AI-Proof Your GRC Career Course (https://buildmoat.co.uk/resources/products/grc-career-course) — structured course to formalise AI expertise and build market authority
   - SMF16/SMF17 Regulatory Change Playbook (https://buildmoat.co.uk/resources/products/smf16-smf17-playbook) — for compliance leaders managing regulatory change
   - Reasonable Steps Evidence Pack (https://buildmoat.co.uk/resources/products/reasonable-steps-evidence-pack) — templates for SMF accountability evidence
   - SAR & AML Case File Quality Pack (https://buildmoat.co.uk/resources/products/sar-aml-quality-pack) — for MLROs and financial crime teams
   - SMF16, SMF17 & MLRO Pain Point Library (https://buildmoat.co.uk/resources/products/smf-mlro-pain-point-library) — structural challenges and fixes for senior compliance leaders
   Recommend the 2-3 most relevant to their specific role and challenge.)
7. Your Next Steps — Personal Development Action Plan (a structured plan covering all four tracks below. Be specific and actionable for a GRC professional:
   a) AI Training: Which AI tools and concepts to learn first, in what order, linked to their role. Reference the most relevant BuildMoat training (AI Literacy Toolkit or GRC Career Course/Playbook) as the starting point. Include 1-2 external AI learning resources appropriate for regulated professionals.
   b) Playbooking Your Workflows: Identify 2-3 of their current compliance workflows (from their tasks description) that should be documented as AI-assisted playbooks — explain what to capture, why it builds defensible evidence, and how to structure it for FCA scrutiny.
   c) Updating Your CV and Professional Profile: Specific guidance on how to reflect AI skills on a compliance CV and LinkedIn — what terminology to use (e.g. "AI-assisted regulatory change monitoring", "prompt engineering for compliance use cases"), which skills to add, and how to position this for the market without overstating capability.
   d) Professional and Regulatory Development: Suggest 1-2 relevant professional qualifications or CPD activities (e.g. ICA, CISI, relevant FCA guidance reviews) alongside the AI training, so the development plan is balanced across technical AI skills and regulatory depth.)
8. Managing AI Risk in a Regulated Environment (short section on the key risks of AI adoption specific to their role — model risk, explainability, data governance — and how to manage them within FCA expectations)

Style the HTML with:
- Black and white color scheme
- Clean, professional typography suitable for a compliance professional
- Use <h2> for section headers with border-bottom: 2px solid #000 and padding-bottom: 8px
- Use tables with clean borders for structured data (skills gap, opportunities)
- Add padding and spacing for readability
- Make it look like a premium regulatory consulting deliverable`;

        const completion = await openai.chat.completions.create({
          model: "gpt-6-luna",
          // Reasoning off: matches the old model, keeps temperature valid and leaves
          // the whole token limit for the report
          reasoning_effort: "none",
          messages: [
            { role: "developer", content: "You are a specialist AI adoption advisor for UK financial services GRC professionals. You have deep knowledge of FCA regulations, SMCR, MLRO obligations, AML/financial crime, and how AI applies within compliance functions. Generate professional, precise, regulation-aware HTML reports tailored to compliance leaders. Output ONLY HTML content, no markdown code fences." },
            { role: "user", content: prompt }
          ],
          max_completion_tokens: 5500,
          temperature: 0.7,
        });

        let rawHtml = completion.choices[0]?.message?.content || "";
        rawHtml = rawHtml.replace(/```html\n?/g, "").replace(/```\n?/g, "").trim();
        reportHtml = sanitizeHtml(rawHtml, {
          allowedTags: sanitizeHtml.defaults.allowedTags.concat(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'img', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'div', 'span', 'br', 'hr', 'strong', 'em', 'ul', 'ol', 'li', 'p', 'a', 'b', 'i']),
          allowedAttributes: {
            ...sanitizeHtml.defaults.allowedAttributes,
            '*': ['style', 'class'],
            'a': ['href', 'target', 'rel', 'style'],
            'img': ['src', 'alt', 'style'],
            'td': ['colspan', 'rowspan', 'style'],
            'th': ['colspan', 'rowspan', 'style'],
          },
          allowedSchemes: ['http', 'https', 'mailto'],
        });
        console.log(`OpenAI report generated and sanitized for ${data.email}`);
      } catch (aiError) {
        console.error("OpenAI report generation failed:", aiError);
        reportHtml = `
<div style="padding: 30px;">
  <h2 style="border-bottom: 2px solid #000; padding-bottom: 10px;">AI Skills Assessment Summary</h2>
  <p>Thank you for completing the AI Skills Mapper, ${escapeHtml(data.fullName)}.</p>
  <p>Based on your profile as <strong>${escapeHtml(data.jobTitle)}</strong> at <strong>${escapeHtml(data.company)}</strong>, with ${escapeHtml(data.aiUsage)} AI usage across a team of ${escapeHtml(data.teamSize)}, we've identified key opportunities for your AI adoption journey.</p>
  <h3>Your Next Steps</h3>
  <ul>
    <li>Book a discovery call to discuss your personalized strategy</li>
    <li>Explore the MOAT Framework at buildmoat.co.uk</li>
    <li>Subscribe to The MOAT Newsletter for weekly AI adoption insights</li>
  </ul>
  <p><a href="https://calendly.com/emekaogb/ai-skills-mapper" style="display: inline-block; background: #000; color: #fff; padding: 12px 24px; text-decoration: none; font-weight: 600;">Book Your Discovery Call</a></p>
</div>`;
      }

      if (leadId) {
        try {
          await storage.updateSkillsMapperLeadReport(leadId, reportHtml, "generated");
        } catch (updateErr) {
          console.error("Failed to update lead report:", updateErr);
        }
      }

      let emailSent = false;
      try {
        const { client: sgMail, fromEmail } = await getUncachableSendGridClient();

        const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 700px; margin: 0 auto; padding: 20px;">
  <div style="border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px;">
    <h1 style="font-size: 24px; font-weight: bold; margin: 0;">BuildMoat</h1>
  </div>
  
  <p style="font-size: 16px;">Hi ${escapeHtml(data.fullName)},</p>
  
  <p style="font-size: 16px;">Thank you for using the AI Skills Mapper. Here is your personalized AI Skills Development Report.</p>
  
  <div style="border: 1px solid #e5e5e5; padding: 30px; margin: 30px 0;">
    ${reportHtml}
  </div>
  
  <div style="background-color: #000; color: #fff; padding: 24px; text-align: center; margin: 30px 0;">
    <h3 style="margin: 0 0 12px 0;">Want to accelerate your AI adoption?</h3>
    <p style="margin: 0 0 20px 0; color: #ccc;">Book a free discovery call to discuss your personalized report.</p>
    <a href="https://calendly.com/emekaogb/ai-skills-mapper" style="display: inline-block; background-color: #fff; color: #000; padding: 12px 24px; text-decoration: none; font-weight: 600;">Book Your Discovery Call</a>
  </div>
  
  <p style="font-size: 16px;">Best,<br>Emeka<br>BuildMoat</p>
  
  <div style="border-top: 1px solid #e5e5e5; padding-top: 20px; margin-top: 30px;">
    <p style="font-size: 12px; color: #666;">BuildMoat | Human infrastructure for AI adoption<br>
    <a href="https://buildmoat.co.uk" style="color: #666;">buildmoat.co.uk</a> | <a href="mailto:hello@buildmoat.co.uk" style="color: #666;">hello@buildmoat.co.uk</a></p>
  </div>
</body>
</html>`;

        const adminHtml = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="border-bottom: 2px solid #000; padding-bottom: 10px;">New AI Skills Mapper Lead</h2>
  <table style="border-collapse: collapse; width: 100%;">
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Name</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(data.fullName)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Email</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(data.email)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Job Title</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(data.jobTitle)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Company</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(data.company)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Role Type</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(data.roleType)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Team Size</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(data.teamSize)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>AI Usage</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(data.aiUsage)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Tasks & Tools</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(data.tasksAndTools)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Challenge</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(data.aiChallenge)}</td></tr>
    <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Urgency</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(data.urgency)}</td></tr>
  </table>
</div>`;

        await sgMail.send([
          {
            to: data.email,
            from: { email: fromEmail, name: "Emeka @ BuildMoat" },
            subject: `Your AI Skills Report - ${data.fullName}`,
            text: `Hi ${data.fullName},\n\nThank you for using the AI Skills Mapper. Your personalized report is attached.\n\nBook a discovery call: https://calendly.com/emekaogb/ai-skills-mapper\n\nBest,\nEmeka\nBuildMoat`,
            html: emailHtml,
          },
          {
            to: "hello@buildmoat.co.uk",
            from: { email: fromEmail, name: "BuildMoat System" },
            subject: `[AI Skills Mapper] New lead: ${data.fullName} - ${data.company}`,
            text: `New AI Skills Mapper lead:\nName: ${data.fullName}\nEmail: ${data.email}\nTitle: ${data.jobTitle}\nCompany: ${data.company}\nRole: ${data.roleType}\nTeam: ${data.teamSize}\nAI Usage: ${data.aiUsage}\nChallenge: ${data.aiChallenge}\nUrgency: ${data.urgency}`,
            html: adminHtml,
          }
        ]);
        emailSent = true;
        console.log(`Skills mapper emails sent to ${data.email} and admin`);
        if (leadId) {
          try {
            await storage.updateSkillsMapperLeadReport(leadId, reportHtml, "sent");
          } catch (updateErr) {
            console.error("Failed to update email status:", updateErr);
          }
        }
      } catch (emailError) {
        console.error("Failed to send skills mapper email:", emailError);
        if (leadId) {
          try {
            await storage.updateSkillsMapperLeadReport(leadId, reportHtml, "email_failed");
          } catch (updateErr) {
            console.error("Failed to update email status:", updateErr);
          }
        }
      }

      return res.json({
        success: true,
        reportHtml,
        emailSent,
        message: emailSent 
          ? "Your AI Skills Report has been generated and sent to your email!" 
          : "Your AI Skills Report has been generated! (Email delivery may be delayed)",
      });

    } catch (error) {
      console.error("Skills mapper error:", error);
      return res.status(500).json({ error: "Failed to generate report. Please try again." });
    }
  });

  // Workshop waitlist signup endpoint
  app.post("/api/waitlist", publicFormLimiter, async (req, res) => {
    try {
      const result = waitlistSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: result.error.errors[0]?.message || "Invalid email" 
        });
      }

      const { email, name, role, source } = result.data;

      // Save to database
      const waitlistEntry = await storage.createWaitlistEmail({ email, name, role, source });
      console.log(`Waitlist signup saved to database: ${email} (source: ${source}, name: ${name || 'N/A'}, role: ${role || 'N/A'})`);

      // Add to Google Sheets (non-blocking) - include name and company/role
      appendToWaitlistSheet(email, source, name, role).catch(err => {
        console.error("Google Sheets append failed:", err);
      });

      // Subscribe to Beehiiv newsletter (non-blocking)
      subscribeToNewsletter(email, source).catch(err => {
        console.error("Beehiiv subscription failed:", err);
      });

      // Send confirmation email via SendGrid
      try {
        const { client: sgMail, fromEmail } = await getUncachableSendGridClient();
        
        const isPilot = source.includes("30-day-pilot");
        const isSprint = source.includes("ai-adoption-sprint");
        const isCourse = source.includes("grc-career-course");
        
        // Pilot-specific email content
        const pilotConfirmationEmail = {
          to: email,
          cc: "hello@buildmoat.co.uk",
          from: { email: fromEmail, name: "Emeka @ BuildMoat" },
          subject: "You're on the 30-Day Pilot Waitlist",
          text: `Hi,

Thanks for your interest in the 30-Day AI Adoption Pilot.

We're running a small number of pilots in January to help organisations make AI adoption visible, social, and measurable - without new tools or employee monitoring.

I'll be in touch shortly with more details.

In the meantime:
- Subscribe to the MOAT Newsletter at buildmoat.beehiiv.com
- Visit buildmoat.co.uk to learn more about our approach

Speak soon.

Emeka
Founder, Build Moat`,
          html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h1 style="color: #000; border-bottom: 3px solid #000; padding-bottom: 15px; margin-bottom: 25px;">
    You're on the Pilot Waitlist
  </h1>
  
  <p style="font-size: 16px; line-height: 1.6;">Hi,</p>
  
  <p style="font-size: 16px; line-height: 1.6;">
    Thanks for your interest in the <strong>30-Day AI Adoption Pilot</strong>.
  </p>
  
  <p style="font-size: 16px; line-height: 1.6;">
    We're running a small number of pilots in January to help organisations make AI adoption <strong>visible</strong>, <strong>social</strong>, and <strong>measurable</strong> - without new tools or employee monitoring.
  </p>
  
  <p style="font-size: 16px; line-height: 1.6;">
    I'll be in touch shortly with more details.
  </p>
  
  <h3 style="color: #000; margin-top: 30px;">In the meantime:</h3>
  <ul style="font-size: 15px; line-height: 1.8;">
    <li>Subscribe to <a href="https://buildmoat.beehiiv.com" style="color: #000; font-weight: bold;">the MOAT Newsletter</a></li>
    <li>Visit <a href="https://buildmoat.co.uk" style="color: #000; font-weight: bold;">buildmoat.co.uk</a> to learn more about our approach</li>
  </ul>
  
  <p style="font-size: 16px; line-height: 1.6; margin-top: 30px;">
    Speak soon.
  </p>

  <hr style="margin: 40px 0; border: none; border-top: 1px solid #ddd;">
  
  <p style="color: #666; font-size: 14px;">
    <strong>Emeka</strong><br>
    Founder, Build Moat<br>
    <a href="https://buildmoat.co.uk" style="color: #000;">buildmoat.co.uk</a>
  </p>
</div>
          `.trim()
        };

        // Workshop-specific email content - AI Adoption Workshop
        const greeting = name ? `Hi ${escapeHtml(name)},` : "Hi,";
        const workshopConfirmationEmail = {
          to: email,
          from: { email: fromEmail, name: "Emeka @ BuildMoat" },
          subject: "You're on the BuildMoat Workshop Waitlist",
          text: `${name ? `Hi ${name},` : "Hi,"}

Thanks for joining the BuildMoat Workshop waitlist.

Most organisations see only 15% AI adoption. The BuildMoat Workshop will show you why-and how to fix it using the MOAT Framework.

You'll be among the first to access the January 2026 cohort. Limited to 15 participants to ensure depth and peer connection.

In the meantime:
- Subscribe to the MOAT Newsletter at buildmoat.beehiiv.com
- Visit buildmoat.co.uk to learn more about our framework

See you soon.

Emeka
Founder, Build Moat`,
          html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #0A1628; color: #E2E8F0;">
  <div style="border-bottom: 2px solid #C9A227; padding-bottom: 15px; margin-bottom: 25px;">
    <span style="font-size: 24px; color: #F8F6F1;">Build<span style="color: #C9A227;">Moat</span></span>
  </div>
  
  <h1 style="color: #F8F6F1; font-size: 28px; margin-bottom: 20px;">
    You're on the Waitlist
  </h1>
  
  <p style="font-size: 16px; line-height: 1.6; color: #E2E8F0;">${greeting}</p>
  
  <p style="font-size: 16px; line-height: 1.6; color: #E2E8F0;">
    Thanks for joining the <strong style="color: #C9A227;">BuildMoat Workshop</strong> waitlist.
  </p>
  
  <p style="font-size: 16px; line-height: 1.6; color: #9CA3AF;">
    Most organisations see only 15% AI adoption. The BuildMoat Workshop will show you why-and how to fix it using the <strong style="color: #C9A227;">MOAT Framework</strong>.
  </p>
  
  <p style="font-size: 16px; line-height: 1.6; color: #E2E8F0;">
    You'll be among the first to access the January 2026 cohort. Limited to 15 participants to ensure depth and peer connection.
  </p>
  
  <h3 style="color: #C9A227; margin-top: 30px;">In the meantime:</h3>
  <ul style="font-size: 15px; line-height: 1.8; color: #E2E8F0;">
    <li>Subscribe to <a href="https://buildmoat.beehiiv.com" style="color: #C9A227; font-weight: bold;">the MOAT Newsletter</a></li>
    <li>Visit <a href="https://buildmoat.co.uk" style="color: #C9A227; font-weight: bold;">buildmoat.co.uk</a> to learn more about our framework</li>
  </ul>
  
  <p style="font-size: 16px; line-height: 1.6; margin-top: 30px; color: #E2E8F0;">
    See you soon.
  </p>

  <hr style="margin: 40px 0; border: none; border-top: 1px solid #1A2F4A;">
  
  <p style="color: #9CA3AF; font-size: 14px;">
    <strong style="color: #F8F6F1;">Emeka</strong><br>
    Founder, Build Moat<br>
    <a href="https://buildmoat.co.uk" style="color: #C9A227;">buildmoat.co.uk</a>
  </p>
</div>
          `.trim()
        };

        // Sprint-specific confirmation email - AI Adoption Sprint
        const sprintGreeting = name ? `Hi ${escapeHtml(name)},` : "Hi,";
        const sprintConfirmationEmail = {
          to: email,
          from: { email: fromEmail, name: "Emeka @ BuildMoat" },
          subject: "You're registered for the AI Adoption Sprint",
          text: `${name ? `Hi ${name},` : "Hi,"}

Thanks for registering your interest in the AI Adoption Sprint.

This is a 10-day practitioner sprint for experienced professionals who want to operate credibly in AI adoption and transformation.

Places are limited to 8-12 participants per cohort. I'll be in touch shortly with next steps and cohort dates.

In the meantime:
- Subscribe to the MOAT Newsletter at buildmoat.beehiiv.com
- Visit buildmoat.co.uk to learn more about our approach

Speak soon.

Emeka
Founder, BuildMoat`,
          html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h1 style="color: #000; border-bottom: 3px solid #000; padding-bottom: 15px; margin-bottom: 25px;">
    You're Registered
  </h1>
  
  <p style="font-size: 16px; line-height: 1.6;">${sprintGreeting}</p>
  
  <p style="font-size: 16px; line-height: 1.6;">
    Thanks for registering your interest in the <strong>AI Adoption Sprint</strong>.
  </p>
  
  <p style="font-size: 16px; line-height: 1.6;">
    This is a 10-day practitioner sprint for experienced professionals who want to operate credibly in AI adoption and transformation.
  </p>
  
  <p style="font-size: 16px; line-height: 1.6;">
    Places are limited to 8-12 participants per cohort. I'll be in touch shortly with next steps and cohort dates.
  </p>
  
  <h3 style="color: #000; margin-top: 30px;">In the meantime:</h3>
  <ul style="font-size: 15px; line-height: 1.8;">
    <li>Subscribe to <a href="https://buildmoat.beehiiv.com" style="color: #000; font-weight: bold;">the MOAT Newsletter</a></li>
    <li>Visit <a href="https://buildmoat.co.uk" style="color: #000; font-weight: bold;">buildmoat.co.uk</a> to learn more about our approach</li>
  </ul>
  
  <p style="font-size: 16px; line-height: 1.6; margin-top: 30px;">
    Speak soon.
  </p>

  <hr style="margin: 40px 0; border: none; border-top: 1px solid #ddd;">
  
  <p style="color: #666; font-size: 14px;">
    <strong>Emeka</strong><br>
    Founder, BuildMoat<br>
    <a href="https://buildmoat.co.uk" style="color: #000;">buildmoat.co.uk</a>
  </p>
</div>
          `.trim()
        };

        // Course-specific confirmation email
        const courseGreeting = name ? `Hi ${escapeHtml(name)},` : "Hi,";
        const courseConfirmationEmail = {
          to: email,
          from: { email: fromEmail, name: "Emeka @ BuildMoat" },
          subject: "You're on the Waiting List - AI-Proof Your GRC Career Course",
          text: `${name ? `Hi ${name},` : "Hi,"}

Thanks for joining the waiting list for the AI-Proof Your GRC Career Course.

This is the comprehensive programme for experienced GRC professionals who want to move beyond AI literacy into genuine market authority - covering AI governance frameworks, the UK regulatory landscape, and how to build the kind of external credibility that creates real options in your career.

You'll be among the first to know when the course opens for enrolment.

In the meantime:
- Subscribe to the MOAT Newsletter at buildmoat.beehiiv.com
- Visit buildmoat.co.uk to learn more about our resources

Speak soon.

Emeka
Founder, BuildMoat`,
          html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #0A1628; color: #E2E8F0;">
  <div style="border-bottom: 2px solid #C9A227; padding-bottom: 15px; margin-bottom: 25px;">
    <span style="font-size: 24px; color: #F8F6F1;">Build<span style="color: #C9A227;">Moat</span></span>
  </div>

  <h1 style="color: #F8F6F1; font-size: 28px; margin-bottom: 20px;">
    You're on the Waiting List
  </h1>

  <p style="font-size: 16px; line-height: 1.6; color: #E2E8F0;">${courseGreeting}</p>

  <p style="font-size: 16px; line-height: 1.6; color: #E2E8F0;">
    Thanks for joining the waiting list for the <strong style="color: #C9A227;">AI-Proof Your GRC Career Course</strong>.
  </p>

  <p style="font-size: 16px; line-height: 1.6; color: #9CA3AF;">
    This is the comprehensive programme for experienced GRC professionals who want to move beyond AI literacy into genuine market authority — covering AI governance frameworks, the UK regulatory landscape, and how to build the credibility that creates real options in your career.
  </p>

  <p style="font-size: 16px; line-height: 1.6; color: #E2E8F0;">
    You'll be among the first to know when the course opens for enrolment.
  </p>

  <h3 style="color: #C9A227; margin-top: 30px;">In the meantime:</h3>
  <ul style="font-size: 15px; line-height: 1.8; color: #E2E8F0;">
    <li>Subscribe to <a href="https://buildmoat.beehiiv.com" style="color: #C9A227; font-weight: bold;">the MOAT Newsletter</a></li>
    <li>Visit <a href="https://buildmoat.co.uk" style="color: #C9A227; font-weight: bold;">buildmoat.co.uk</a> to explore our other resources</li>
  </ul>

  <p style="font-size: 16px; line-height: 1.6; margin-top: 30px; color: #E2E8F0;">
    Speak soon.
  </p>

  <hr style="margin: 40px 0; border: none; border-top: 1px solid #1A2F4A;">

  <p style="color: #9CA3AF; font-size: 14px;">
    <strong style="color: #F8F6F1;">Emeka</strong><br>
    Founder, BuildMoat<br>
    <a href="https://buildmoat.co.uk" style="color: #C9A227;">buildmoat.co.uk</a>
  </p>
</div>
          `.trim()
        };

        // Determine email type label for notification
        const emailTypeLabel = isCourse ? "GRC Career Course Waitlist" : (isSprint ? "AI Adoption Sprint" : (isPilot ? "30-Day Pilot" : "Workshop"));
        const emailSubjectPrefix = isCourse ? "[Course Waitlist]" : (isSprint ? "[AI Sprint]" : (isPilot ? "[30-Day Pilot]" : "[Workshop Waitlist]"));

        // Notification email to admin
        const adminNotificationEmail = {
          to: "hello@buildmoat.co.uk",
          from: fromEmail,
          subject: `${emailSubjectPrefix} New signup: ${name ? `${name} - ` : ''}${email}`,
          text: `New ${emailTypeLabel} signup:\n\nEmail: ${email}${name ? `\nName: ${name}` : ''}${role ? `\nCompany: ${role}` : ''}\nSource: ${source}\nTimestamp: ${new Date().toISOString()}`,
          html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #000; border-bottom: 2px solid #000; padding-bottom: 10px;">New ${emailTypeLabel} Registration</h2>
  ${name ? `<p><strong>Name:</strong> ${escapeHtml(name)}</p>` : ''}
  <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
  ${role ? `<p><strong>Company:</strong> ${escapeHtml(role)}</p>` : ''}
  <p><strong>Source:</strong> ${escapeHtml(source)}</p>
  <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
</div>
          `.trim()
        };

        // Select the right confirmation email based on source
        const confirmationEmail = isCourse ? courseConfirmationEmail : (isSprint ? sprintConfirmationEmail : (isPilot ? pilotConfirmationEmail : workshopConfirmationEmail));
        
        // Send both confirmation and admin notification
        await sgMail.send([confirmationEmail, adminNotificationEmail]);
        console.log(`${emailTypeLabel} emails sent: confirmation to ${email}, notification to admin`);
      } catch (emailError) {
        console.error("Failed to send waitlist emails:", emailError);
      }

      return res.json({ 
        success: true,
        message: "You're on the waitlist! Check your email for confirmation."
      });
    } catch (error) {
      console.error("Waitlist signup error:", error);
      return res.status(500).json({ 
        error: "Failed to join waitlist. Please try again." 
      });
    }
  });

  // Admin endpoint to view waitlist emails (protected)
  app.get("/api/admin/waitlist", requireAuth, async (req, res) => {
    try {
      const waitlistEmails = await storage.getWaitlistEmails();
      return res.json(waitlistEmails);
    } catch (error) {
      console.error("Failed to fetch waitlist emails:", error);
      return res.status(500).json({ 
        error: "Failed to fetch waitlist data" 
      });
    }
  });

  // AI Compliance Co-Pilot waitlist signup
  app.post("/api/compliance-waitlist", publicFormLimiter, async (req, res) => {
    try {
      const result = insertComplianceWaitlistSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.errors[0]?.message || "Invalid input" });
      }

      const entry = await storage.createComplianceWaitlistEntry(result.data);

      // Send notification email via nodemailer (SMTP)
      try {
        const transporter = nodemailer.createTransport({
          host: "smtp.sendgrid.net",
          port: 587,
          auth: {
            user: "apikey",
            pass: process.env.SENDGRID_API_KEY,
          },
        });

        await transporter.sendMail({
          from: "hello@buildmoat.co.uk",
          to: "hello@buildmoat.co.uk",
          subject: "New AI Compliance Co-Pilot Waitlist Signup",
          text: `New waitlist signup:\n\nName: ${entry.firstName} ${entry.lastName}\nEmail: ${entry.email}\nDate: ${new Date().toLocaleString("en-GB")}`,
          html: `
            <h2>New AI Compliance Co-Pilot Waitlist Signup</h2>
            <p><strong>Name:</strong> ${entry.firstName} ${entry.lastName}</p>
            <p><strong>Email:</strong> ${entry.email}</p>
            <p><strong>Date:</strong> ${new Date().toLocaleString("en-GB")}</p>
            <hr/>
            <p style="color:#666;font-size:12px;">AI Compliance Co-Pilot - Win 1 of 5 FREE Accounts</p>
          `,
        });
      } catch (emailErr) {
        console.error("Failed to send compliance waitlist notification email:", emailErr);
      }

      return res.json({ success: true });
    } catch (error) {
      console.error("Compliance waitlist error:", error);
      return res.status(500).json({ error: "Failed to join waitlist. Please try again." });
    }
  });

  // Admin: compliance waitlist entries
  app.get("/api/admin/compliance-waitlist", requireAuth, async (req, res) => {
    try {
      const entries = await storage.getComplianceWaitlistEntries();
      return res.json(entries);
    } catch (error) {
      console.error("Failed to fetch compliance waitlist:", error);
      return res.status(500).json({ error: "Failed to fetch data" });
    }
  });

  // Book a Demo request
  app.post("/api/demo-request", publicFormLimiter, async (req, res) => {
    try {
      // Turnstile verification
      const cfTurnstileToken = req.body?.cfTurnstileToken;
      const turnstileSecret = process.env.TURNSTILE_SECRET_KEY ||
        (process.env.NODE_ENV !== "production" ? "1x0000000000000000000000000000000AA" : null);
      if (turnstileSecret) {
        const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ secret: turnstileSecret, response: cfTurnstileToken || "" }),
        });
        const verifyData = await verifyRes.json() as { success: boolean };
        if (!verifyData.success) {
          return res.status(400).json({ error: "Human verification failed. Please try again." });
        }
      } else {
        console.warn("[Turnstile] TURNSTILE_SECRET_KEY not configured — skipping verification");
      }

      const result = insertDemoRequestSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.errors[0]?.message || "Invalid input" });
      }

      const entry = await storage.createDemoRequest(result.data);

      // Google Sheets (fire-and-forget)
      appendToDemoRequestSheet({
        firstName: entry.firstName,
        lastName: entry.lastName,
        jobRole: entry.jobRole,
        email: entry.email,
        phone: entry.phone,
        company: entry.company,
        subSector: entry.subSector,
        companySize: entry.companySize,
        challenges: entry.challenges as string[] | null,
        howFound: entry.howFound,
      }).catch((err) => console.error("Google Sheets append failed:", err));

      // Email notification (fire-and-forget)
      getUncachableSendGridClient().then(({ client, fromEmail }) => {
        const challenges = (entry.challenges as string[] | null)?.join(", ") || "Not specified";
        return client.send({
          to: "hello@buildmoat.co.uk",
          from: fromEmail,
          subject: `New Demo Request: ${entry.firstName} ${entry.lastName} — ${entry.company}`,
          text: [
            `New demo request submitted via buildmoat.co.uk`,
            ``,
            `Name:       ${entry.firstName} ${entry.lastName}`,
            `Role:       ${entry.jobRole}`,
            `Company:    ${entry.company}`,
            `Sector:     ${entry.subSector || "Not specified"}`,
            `Size:       ${entry.companySize || "Not specified"}`,
            `Email:      ${entry.email}`,
            `Phone:      ${entry.phone || "Not provided"}`,
            `Challenges: ${challenges}`,
            `How found:  ${entry.howFound || "Not specified"}`,
          ].join("\n"),
          html: `
            <h2>New Demo Request</h2>
            <table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
              <tr><td><strong>Name</strong></td><td>${entry.firstName} ${entry.lastName}</td></tr>
              <tr><td><strong>Role</strong></td><td>${entry.jobRole}</td></tr>
              <tr><td><strong>Company</strong></td><td>${entry.company}</td></tr>
              <tr><td><strong>Sector</strong></td><td>${entry.subSector || "Not specified"}</td></tr>
              <tr><td><strong>Size</strong></td><td>${entry.companySize || "Not specified"}</td></tr>
              <tr><td><strong>Email</strong></td><td><a href="mailto:${entry.email}">${entry.email}</a></td></tr>
              <tr><td><strong>Phone</strong></td><td>${entry.phone || "Not provided"}</td></tr>
              <tr><td><strong>Challenges</strong></td><td>${challenges}</td></tr>
              <tr><td><strong>How found</strong></td><td>${entry.howFound || "Not specified"}</td></tr>
            </table>
          `,
        });
      }).catch((err) => console.error("Demo request email failed:", err));

      // Slack notification (fire-and-forget)
      postToSlack(
        `:calendar: *New Demo Request*\n*Name:* ${entry.firstName} ${entry.lastName}\n*Role:* ${entry.jobRole}\n*Company:* ${entry.company} (${entry.subSector})\n*Email:* ${entry.email}\n*Phone:* ${entry.phone || "—"}\n*Size:* ${entry.companySize}\n*Challenges:* ${(entry.challenges as string[] | null)?.join(", ") || "—"}\n*How found:* ${entry.howFound || "—"}`
      ).catch((err) => console.error("Slack notification failed:", err));

      return res.json({ success: true });
    } catch (error) {
      console.error("Demo request error:", error);
      return res.status(500).json({ error: "Failed to submit request. Please try again." });
    }
  });

  // Admin: demo requests
  app.get("/api/admin/demo-requests", requireAuth, async (req, res) => {
    try {
      const requests = await storage.getDemoRequests();
      return res.json(requests);
    } catch (error) {
      console.error("Failed to fetch demo requests:", error);
      return res.status(500).json({ error: "Failed to fetch data" });
    }
  });

  // Admin: skills mapper leads
  app.get("/api/admin/skills-mapper", requireAuth, async (req, res) => {
    try {
      const leads = await storage.getSkillsMapperLeads();
      return res.json(leads);
    } catch (error) {
      console.error("Failed to fetch skills mapper leads:", error);
      return res.status(500).json({ error: "Failed to fetch data" });
    }
  });

  // Stripe: create a checkout session for a paid resource
  const checkoutSessionSchema = z.object({
    resourceId: z.string().min(1, "resourceId is required"),
  });

  app.post("/api/stripe/checkout-session", async (req, res) => {
    const parsed = checkoutSessionSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.errors[0]?.message ?? "Invalid request" });
    }
    const { resourceId } = parsed.data;

    const resource = PAID_RESOURCES[resourceId];
    if (!resource) {
      return res.status(400).json({ error: "Unknown resource" });
    }

    try {
      const stripe = getStripeClient();
      const baseUrl = process.env.APP_BASE_URL ||
        (() => {
          const host = req.headers.host || "localhost:5000";
          const protocol = req.headers["x-forwarded-proto"] || "https";
          return `${protocol}://${host}`;
        })();

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        line_items: [{ price: resource.stripePriceId, quantity: 1 }],
        metadata: { resourceId },
         billing_address_collection: "auto",
        ...(resourceId === "ai-accountability-starter-kit" ? {
          customer_creation: "always" as const,
          custom_fields: [
            {
              key: "organisation",
              label: { type: "custom" as const, custom: "Organisation" },
              type: "text" as const,
              optional: false,
            },
          ],
        } : {}),
        success_url: resourceId === "ai-accountability-starter-kit"
          ? `${baseUrl}/resources/ai-accountability-starter-kit/thank-you?session_id={CHECKOUT_SESSION_ID}`
          : `${baseUrl}/resources/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: resourceId === "ai-accountability-starter-kit"
          ? `${baseUrl}/resources/ai-accountability-starter-kit?checkout=cancelled`
          : `${baseUrl}/resources`,
      });

      return res.json({ url: session.url });
    } catch (err: any) {
      console.error("Stripe checkout session error:", err.message);
      if (err.message?.includes("STRIPE_SECRET_KEY_PROD")) {
        return res.status(503).json({ error: "Payment system not yet configured. Please contact us directly." });
      }
      return res.status(500).json({ error: "Failed to create checkout session" });
    }
  });

  async function verifyPaidPurchase(sessionId: string) {
    const stripe = getStripeClient();
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const resourceId = session.metadata?.resourceId;
    const resource = resourceId ? PAID_RESOURCES[resourceId] : undefined;

    if (!resource || session.payment_status !== "paid") {
      return null;
    }

    return { session, resourceId: resourceId!, resource };
  }

  app.get("/api/stripe/purchase-access", async (req, res) => {
    const sessionId = typeof req.query.session_id === "string" ? req.query.session_id : "";
    const token = typeof req.query.token === "string" ? req.query.token : "";
    const tokenPayload = token ? verifyPaidAccessToken(token) : null;
    const purchaseSessionId = tokenPayload?.sessionId || sessionId;
    if (!purchaseSessionId) return res.status(400).json({ error: "A purchase session is required" });

    try {
      const purchase = await verifyPaidPurchase(purchaseSessionId);
      if (!purchase || !purchase.resource.files?.length || (tokenPayload && tokenPayload.resourceId !== purchase.resourceId)) {
        return res.status(404).json({ error: "No protected download bundle was found for this purchase" });
      }

      const accessToken = token || createPaidAccessToken(purchase.session.id, purchase.resourceId);
      const downloadUrl = (file: { slug: string }) =>
        `/api/stripe/download?token=${encodeURIComponent(accessToken)}&file=${encodeURIComponent(file.slug)}`;

      return res.json({
        resource: { id: purchase.resourceId, title: purchase.resource.title },
        files: purchase.resource.files.map((file) => ({ ...file, url: downloadUrl(file) })),
        bundleUrl: `/api/stripe/download?token=${encodeURIComponent(accessToken)}&file=bundle`,
      });
    } catch (error) {
      console.error("Unable to verify paid purchase access:", error);
      return res.status(400).json({ error: "We could not verify this purchase session" });
    }
  });

  app.get("/api/stripe/download", async (req, res) => {
    const token = typeof req.query.token === "string" ? req.query.token : "";
    const fileSlug = typeof req.query.file === "string" ? req.query.file : "";
    const tokenPayload = verifyPaidAccessToken(token);
    if (!tokenPayload || !fileSlug) {
      return res.status(400).json({ error: "A valid, unexpired download link is required" });
    }

    try {
      const purchase = await verifyPaidPurchase(tokenPayload.sessionId);
      if (!purchase || purchase.resourceId !== tokenPayload.resourceId || !purchase.resource.filePath || !purchase.resource.files?.length) {
        return res.status(404).json({ error: "No protected download was found for this purchase" });
      }

      const file = fileSlug === "bundle"
        ? {
            filename: purchase.resource.filename,
            label: `${purchase.resource.title} bundle`,
            contentType: "application/zip",
          }
        : purchase.resource.files.find((item) => item.slug === fileSlug);

      if (!file?.filename) {
        return res.status(404).json({ error: "Unknown download" });
      }

      const path = await import("path");
      const fs = await import("fs");
      const baseDirectory = path.resolve(process.cwd(), purchase.resource.filePath);
      const filePath = path.resolve(baseDirectory, file.filename);
      if (!filePath.startsWith(`${baseDirectory}${path.sep}`) || !fs.existsSync(filePath)) {
        return res.status(404).json({ error: "This download is not currently available" });
      }

      console.log(`Paid-resource download: ${purchase.resourceId} / ${fileSlug} / ${purchase.session.id}`);
      return res.type(file.contentType).download(filePath, file.filename);
    } catch (error) {
      console.error("Unable to deliver protected download:", error);
      return res.status(400).json({ error: "We could not verify this download request" });
    }
  });

  // Stripe: webhook — fires after successful payment
  // Sends PDF by email + subscribes buyer to Beehiiv
  app.post("/api/stripe/webhook", async (req, res) => {
    const sig = req.headers["stripe-signature"];
    const webhookSecret = getStripeWebhookSecret();

    let event: Stripe.Event;

    if (!webhookSecret) {
      console.error("Stripe webhook signing secret is not set — rejecting webhook request");
      return res.status(400).send("Webhook Error: Stripe webhook signing secret is not configured");
    }

    if (!sig) {
      console.error("Stripe webhook: missing stripe-signature header");
      return res.status(400).send("Webhook Error: Missing stripe-signature header");
    }

    try {
      const stripe = getStripeClient();
      event = stripe.webhooks.constructEvent(
        req.rawBody as Buffer,
        sig as string,
        webhookSecret
      );
    } catch (err: any) {
      console.error("Stripe webhook signature verification failed:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type !== "checkout.session.completed") return res.json({ received: true });

    try {
      const session = event.data.object as Stripe.Checkout.Session;

      // Only process fully paid sessions
      if (session.payment_status !== "paid") {
        console.log(`Stripe webhook: session ${session.id} has payment_status="${session.payment_status}" — skipping delivery`);
        return res.json({ received: true });
      }

      const email = session.customer_details?.email;
      const customerName = session.customer_details?.name || "";
      const resourceId = session.metadata?.resourceId;

      if (!email || !resourceId) {
        console.error("Stripe webhook: missing email or resourceId", { email, resourceId });
        return res.status(400).json({ error: "Stripe checkout session is missing purchase details" });
      }

      const resource = PAID_RESOURCES[resourceId];
      if (!resource) {
        console.error("Stripe webhook: unknown resourceId", resourceId);
        return res.status(400).json({ error: "Unknown paid resource" });
      }

      console.log(`Stripe purchase confirmed: ${email} bought ${resource.title}`);

      const storedOrder = await db.insert(paidResourceOrders).values({
        stripeEventId: event.id,
        stripeSessionId: session.id,
        resourceId,
        customerEmail: email,
        customerName,
        fulfillmentStatus: "pending",
        createdAt: new Date(),
        updatedAt: new Date(),
      }).onConflictDoNothing({ target: paidResourceOrders.stripeEventId }).returning({
        fulfillmentStatus: paidResourceOrders.fulfillmentStatus,
      });

      if (storedOrder.length === 0) {
        const [existingOrder] = await db.select({
          fulfillmentStatus: paidResourceOrders.fulfillmentStatus,
        }).from(paidResourceOrders).where(eq(paidResourceOrders.stripeEventId, event.id)).limit(1);

        if (existingOrder?.fulfillmentStatus === "delivered") {
          console.log(`Stripe webhook: ${event.id} was already fulfilled`);
          return res.json({ received: true });
        }
      }

      // 1. Send email with the paid bundle (or confirmation if it is not yet uploaded)
      try {
        const { client: sgClient, fromEmail } = await getUncachableSendGridClient();

        const greeting = customerName ? `Hi ${customerName.split(" ")[0]},` : "Hi,";

        let fileAttached = false;
        const attachments: MailDataRequired["attachments"] = [];

        if (resource.filename) {
          try {
            const fs = await import("fs");
            const path = await import("path");
            const resourceDirectory = path.resolve(process.cwd(), resource.filePath || "attached_assets");
            const downloadPath = path.resolve(resourceDirectory, resource.filename);
            if (downloadPath.startsWith(resourceDirectory) && fs.existsSync(downloadPath)) {
              const fileContent = fs.readFileSync(downloadPath).toString("base64");
              attachments.push({
                content: fileContent,
                filename: resource.filename.split("/").pop() || resource.filename,
                type: resource.filename.endsWith(".zip") ? "application/zip" : "application/pdf",
                disposition: "attachment",
              });
              fileAttached = true;
            } else {
              console.error(
                `[ALERT] Paid file not found for paid resource "${resourceId}". ` +
                `Customer ${email} will receive a manual follow-up email instead of immediate delivery. ` +
                `Action required: add the file and set filename in PAID_RESOURCES.`
              );
            }
          } catch (fileErr) {
            console.error(`[ALERT] Could not read paid file for paid resource "${resourceId}":`, fileErr);
          }
        } else {
          console.warn(
              `[OPERATIONAL] Paid resource "${resourceId}" has no filename set in PAID_RESOURCES. ` +
            `Customer ${email} will receive a manual follow-up email. ` +
            `Action required: create the PDF, place it in attached_assets/, and set filename in PAID_RESOURCES.`
          );
        }

        const baseUrl = process.env.APP_BASE_URL || "https://buildmoat.co.uk";
        const accessToken = createPaidAccessToken(session.id, resourceId);
        const accessUrl = `${baseUrl}/resources/success?token=${encodeURIComponent(accessToken)}`;
        const bodyText = fileAttached
          ? `Your copy of ${resource.title} is attached to this email. You can also access each protected file using the secure link below for the next seven days. Thank you for your purchase.`
          : `Thank you for purchasing ${resource.title}. We will be in touch within 24 hours with your download link. If you have any questions, reply to this email.`;

        const htmlBody = `
<html><body style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:40px 20px;">
  <div style="background:#081B2F;padding:32px;border-radius:8px;margin-bottom:24px;">
    <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(196,204,216,0.6);">BuildMoat</p>
    <h1 style="margin:12px 0 0;font-size:22px;font-weight:700;color:white;">${resource.title}</h1>
  </div>
  <p style="color:#081B2F;font-size:15px;">${greeting}</p>
  <p style="color:#6B7280;font-size:14px;line-height:1.7;">${bodyText}</p>
  ${fileAttached ? `<p><a href="${accessUrl}" style="color:#081B2F;font-weight:700;">Access your protected download bundle</a></p>` : `<p style="color:#6B7280;font-size:13px;">Order reference: ${session.id}</p>`}
  <hr style="border:none;border-top:1px solid #F3F4F7;margin:32px 0;">
  <p style="color:#C4CCD8;font-size:12px;text-align:center;">BuildMoat &mdash; buildmoat.co.uk</p>
</body></html>`;

        const emailPayload: MailDataRequired = {
          to: email,
          from: { email: fromEmail, name: "BuildMoat" },
          subject: `Your purchase: ${resource.title}`,
          html: htmlBody,
          text: bodyText,
          ...(attachments.length > 0 ? { attachments } : {}),
        };

        await sgClient.send(emailPayload);
        console.log(`Purchase email sent to ${email} (file attached: ${fileAttached})`);
      } catch (emailErr) {
        console.error("Failed to send purchase email:", emailErr);
        throw emailErr;
      }

      await db.update(paidResourceOrders).set({
        fulfillmentStatus: "delivered",
        fulfilledAt: sql`now()`,
        updatedAt: sql`now()`,
      }).where(eq(paidResourceOrders.stripeEventId, event.id));

      // 2. Subscribe to Beehiiv newsletter
      try {
        const apiKey = process.env.BEEHIIV_API_KEY;
        const publicationId = process.env.BEEHIIV_PUBLICATION_ID;
        if (apiKey && publicationId) {
          const beehiivRes = await fetch(
            `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
            {
              method: "POST",
              headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                email,
                reactivate_existing: true,
                send_welcome_email: false,
                utm_source: "paid-resource-purchase",
                custom_fields: [
                  { name: "purchased_resource", value: resourceId },
                  { name: "purchased_product_name", value: resource.title },
                ],
                tags: [`purchased-${resourceId}`, "paid-resource"],
              }),
            }
          );
          if (beehiivRes.ok) {
            console.log(`Beehiiv subscription added after purchase: ${email}`);
          } else {
            const err = await beehiivRes.json();
            console.error("Beehiiv error after purchase:", JSON.stringify(err));
          }
        } else {
          console.warn("Beehiiv not configured — skipping newsletter subscription after purchase");
        }
      } catch (beehiivErr) {
        console.error("Failed to subscribe buyer to Beehiiv:", beehiivErr);
      }
      return res.json({ received: true });
    } catch (error) {
      console.error("Stripe webhook fulfilment failed:", error);
      try {
        await db.update(paidResourceOrders).set({
          fulfillmentStatus: "failed",
          updatedAt: sql`now()`,
        }).where(eq(paidResourceOrders.stripeEventId, event.id));
      } catch (orderError) {
        console.error("Unable to mark paid order as failed:", orderError);
      }
      return res.status(500).json({ error: "Fulfilment failed; Stripe will retry" });
    }
  });

  // AI Readiness Assessment submission
  app.post("/api/assessment-submit", async (req, res) => {
    const { name, email, role, totalScore, tier, sectionScores } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    // Return success immediately - all integrations run in background
    res.json({ success: true });

    // Background: Beehiiv + SendGrid
    (async () => {
      // 1. Beehiiv
      try {
        const apiKey = process.env.BEEHIIV_API_KEY;
        const publicationId = process.env.BEEHIIV_PUBLICATION_ID;
        if (apiKey && publicationId) {
          const tierTag = `ai-readiness-${tier === "AI-Ready" ? "ready" : tier.toLowerCase()}`;
          const beehiivRes = await fetch(
            `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
            {
              method: "POST",
              headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                email,
                reactivate_existing: true,
                send_welcome_email: false,
                utm_source: "ai-readiness-assessment",
                custom_fields: [
                  { name: "name", value: name || "" },
                  { name: "role", value: role || "" },
                  { name: "total_score", value: String(totalScore) },
                  { name: "tier", value: tier },
                ],
                tags: [tierTag, "ai-readiness-assessment"],
              }),
            }
          );
          const beehiivData = await beehiivRes.json();
          if (beehiivRes.ok) {
            console.log(`Assessment Beehiiv subscriber added: ${email} tier=${tier}`);
          } else {
            console.error(`Assessment Beehiiv error for ${email}:`, JSON.stringify(beehiivData));
          }
        } else {
          console.warn("Beehiiv credentials not configured for assessment submit");
        }
      } catch (beehiivErr) {
        console.error("Assessment Beehiiv submission failed:", beehiivErr);
      }

      // 2. SendGrid results email
      try {
        const { client, fromEmail } = await getUncachableSendGridClient();

        const sectionNames: Record<string, string> = {
          literacy: "AI Literacy",
          role:     "AI in Your Role",
          risk:     "AI Risk Awareness",
          career:   "Career Positioning",
        };

        const gapAdvice: Record<string, string> = {
          literacy: "Your AI literacy needs attention. You should build foundational understanding of how AI systems work, including LLMs, hallucination risks, and prompt engineering. Start with a structured course and begin using AI tools daily.",
          role:     "AI is not yet integrated into your daily work. Start by identifying 3 tasks AI could assist with this week, and experiment with using Claude or ChatGPT for regulatory research, policy drafting, or report summarisation.",
          risk:     "Your AI risk awareness is a gap. You need to understand how AI-specific risks (bias, explainability, accountability) map to existing regulatory frameworks like SM&CR and the EU AI Act. This is essential for your credibility.",
          career:   "Your career positioning does not reflect AI capability. Update your CV and LinkedIn profile, complete at least one AI-related certification, and develop your positioning statement for the AI + GRC intersection.",
        };

        const productRecs: Record<string, { name: string; price: string; cta: string }> = {
          "AI-Ready":  { name: "AI-Proof Your GRC Career Course",   price: "£299", cta: "Designed for professionals at your level who want to formalise their expertise and build market authority." },
          "Competent": { name: "AI-Proof Your GRC Career Playbook", price: "£39",  cta: "The structured 12-month plan and practical tools to close your gaps and move into the AI-Ready tier." },
          "Aware":     { name: "AI Literacy Toolkit",               price: "£19",  cta: "Build your foundation, then progress to the Playbook for your career strategy." },
          "Unaware":   { name: "AI Literacy Toolkit",               price: "£19",  cta: "Your starting point. Essential knowledge and practical tools to move from Unaware to Aware within 90 days." },
        };

        const tierColors: Record<string, string> = {
          "AI-Ready": "#1a7431", "Competent": "#1a5276", "Aware": "#9a6700", "Unaware": "#b91c1c",
        };

        const product = productRecs[tier] || productRecs["Aware"];
        const tierColor = tierColors[tier] || "#081B2F";

        const scoreRows = Object.entries(sectionScores || {}).map(([key, val]) => {
          const pct = Number(val);
          const barColor = pct >= 75 ? "#1a7431" : pct >= 50 ? "#1a5276" : pct >= 25 ? "#9a6700" : "#b91c1c";
          return `
            <tr>
              <td style="padding:8px 0;font-size:13px;color:#6B7280;">${sectionNames[key] || key}</td>
              <td style="padding:8px 0;font-size:13px;font-weight:600;color:${barColor};text-align:right;">${pct}%</td>
            </tr>`;
        }).join("");

        const gapEntries = Object.entries(sectionScores || {})
          .sort(([, a], [, b]) => Number(a) - Number(b))
          .slice(0, 3);

        const gapRows = gapEntries.map(([key], i) => `
          <div style="margin-bottom:16px;padding:16px;background:#F3F4F7;border-radius:6px;border-left:4px solid #9a6700;">
            <p style="margin:0 0 6px;font-size:13px;font-weight:600;color:#081B2F;">${i + 1}. ${sectionNames[key] || key}</p>
            <p style="margin:0;font-size:13px;color:#6B7280;line-height:1.6;">${gapAdvice[key] || ""}</p>
          </div>`).join("");

        const displayName = name ? `, ${name}` : "";
        const subject = `${name ? name + ", your" : "Your"} AI Readiness Score: ${totalScore}/100`;

        const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:Inter,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;padding:40px 20px;">
    <tr><td>
      <table width="600" cellpadding="0" cellspacing="0" align="center" style="max-width:600px;width:100%;background:white;border-radius:8px;overflow:hidden;">
        <!-- Header -->
        <tr>
          <td style="background:#081B2F;padding:40px 40px 32px;text-align:center;">
            <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(196,204,216,0.7);">BuildMoat AI Readiness Assessment</p>
            <div style="font-size:64px;font-weight:700;color:white;line-height:1;margin:16px 0 4px;">${totalScore}</div>
            <p style="margin:0 0 16px;font-size:13px;color:#C4CCD8;">out of 100</p>
            <span style="display:inline-block;padding:6px 20px;border-radius:999px;font-size:13px;font-weight:600;background:${tierColor}22;color:${tierColor};">${tier}</span>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="padding:40px;">
            <p style="margin:0 0 24px;font-size:15px;color:#081B2F;line-height:1.6;">Hi${displayName},</p>
            <p style="margin:0 0 32px;font-size:14px;color:#6B7280;line-height:1.7;">Here are your full AI Readiness results across all four dimensions.</p>

            <!-- Section scores -->
            <p style="margin:0 0 12px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#6B7280;font-weight:600;">Section Scores</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:32px;">
              ${scoreRows}
            </table>

            <!-- Gaps -->
            <p style="margin:0 0 12px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#6B7280;font-weight:600;">Your 3 Biggest Gaps</p>
            ${gapRows}

            <!-- Product -->
            <div style="margin-top:32px;background:#081B2F;border-radius:8px;padding:28px;">
              <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.4);">Recommended Next Step</p>
              <p style="margin:0 0 8px;font-size:20px;font-weight:700;color:white;">${product.name}</p>
              <p style="margin:0 0 20px;font-size:13px;color:rgba(255,255,255,0.6);line-height:1.6;">${product.cta}</p>
              <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" style="display:inline-block;padding:12px 24px;background:white;color:#081B2F;font-size:13px;font-weight:600;border-radius:6px;text-decoration:none;margin-right:12px;">Get the ${product.name} - ${product.price}</a>
            </div>

            <div style="margin-top:24px;text-align:center;">
              <a href="https://calendly.com/emekaogb/ai-compliance-co-pilot" style="display:inline-block;padding:12px 24px;background:#081B2F;color:white;font-size:13px;font-weight:600;border-radius:6px;text-decoration:none;">Book a free accountability review</a>
            </div>
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td style="padding:24px 40px;border-top:1px solid #F3F4F7;text-align:center;">
            <p style="margin:0;font-size:12px;color:#6B7280;">BuildMoat - buildmoat.co.uk</p>
            <p style="margin:4px 0 0;font-size:11px;color:#C4CCD8;">You can unsubscribe from these emails at any time.</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

        await (client as any).send({
          to: email,
          from: { email: fromEmail, name: "BuildMoat" },
          subject,
          text: `Your AI Readiness Score: ${totalScore}/100 (${tier}). View your full results at buildmoat.co.uk/self-assessment.`,
          html,
        });

        console.log(`Assessment results email sent to ${email}`);
      } catch (emailErr) {
        console.error("Assessment results email failed:", emailErr);
      }
    })();
  });

  // Deterministic AI Authority & Value Assessment
  app.post("/api/authority-value-assessments", publicFormLimiter, async (req, res) => {
    const parsed = authorityAssessmentRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Please check the required assessment fields and try again." });
    }

    const answers = {
      ...parsed.data.answers,
      action: sanitizeHtml(parsed.data.answers.action, { allowedTags: [], allowedAttributes: {} }).trim(),
    };
    const contact = {
      ...parsed.data.contact,
      email: parsed.data.contact.email.toLowerCase(),
      additionalComments: sanitizeHtml(parsed.data.contact.additionalComments, { allowedTags: [], allowedAttributes: {} }).trim(),
    };
    if (answers.action.length < 5) {
      return res.status(400).json({ error: "Please describe the proposed business action in a little more detail." });
    }

    const submissionKey = parsed.data.submissionKey;
    const accessTokenHash = createHash("sha256").update(submissionKey).digest("hex");
    const result = evaluateAuthorityAssessment(answers, contact.organisationName);
    let created;
    try {
      created = await storage.createAuthorityValueAssessment({
        submissionKey,
        accessTokenHash,
        firstName: contact.firstName,
        lastName: contact.lastName,
        email: contact.email,
        organisationName: contact.organisationName,
        jobTitle: contact.jobTitle,
        country: contact.country,
        telephone: contact.telephone || null,
        website: contact.website || null,
        additionalComments: contact.additionalComments || null,
        marketingConsent: contact.marketingConsent,
        privacyNoticeVersion: AUTHORITY_ASSESSMENT_PRIVACY_VERSION,
        organisationType: String(answers.organisationType),
        regulatoryStatus: String(answers.regulatoryStatus),
        workflow: String(answers.workflow),
        stage: String(answers.stage),
        authorityStatus: String(answers.authorityStatus),
        commercialStatus: result.dimensions[0]?.label ?? "Not established",
        leadClassification: result.leadClassification,
        pilotReadiness: result.pilotReadiness,
        urgentReview: result.urgentReview,
        answers,
        result: result as unknown as Record<string, unknown>,
        qualification: {
          score: result.qualificationScore,
          factors: result.qualificationFactors,
          gates: result.gates,
          classification: result.leadClassification,
          rationale: result.classificationRationale,
          pilotReadiness: result.pilotReadiness,
          productFitRegistryVersion: "1",
        },
        rulesVersion: result.rulesVersion,
      });
    } catch (error) {
      console.error("Authority assessment save failed:", error instanceof Error ? error.message : "unknown error");
      return res.status(500).json({ error: "We could not save your assessment. Please try again." });
    }

    if (!created.created) {
      return res.json({
        assessmentId: created.assessment.id,
        accessToken: submissionKey,
        result: publicAuthorityAssessmentResult(
          created.assessment.result,
          created.assessment.answers,
          created.assessment.organisationName,
        ),
        emailStatus: created.assessment.emailStatus,
      });
    }

    let emailStatus: "sent" | "failed" = "failed";
    try {
      await sendAuthorityAssessmentReport(created.assessment);
      await storage.updateAuthorityValueAssessmentEmail(created.assessment.id, "sent");
      emailStatus = "sent";
    } catch (error) {
      try {
        await storage.updateAuthorityValueAssessmentEmail(created.assessment.id, "failed");
      } catch {
        // Preserve on-screen results even if email status recording also fails.
      }
      console.error("Authority assessment report delivery failed:", error instanceof Error ? error.message : "unknown error");
    }

    if (contact.marketingConsent) {
      void subscribeToNewsletter(contact.email, "authority-value-assessment").catch((error) => {
        console.error("Assessment marketing opt-in failed:", error instanceof Error ? error.message : "unknown error");
      });
    }

    const shouldNotifyFounder =
      ["sandbox_candidate", "partnership_review"].includes(result.leadClassification) ||
      result.urgentReview ||
      (result.leadClassification === "manual_product_fit_review" && result.qualificationScore >= 8);
    if (shouldNotifyFounder) {
      void sendAuthorityAssessmentFounderNotice(created.assessment).catch((error) => {
        console.error("Authority assessment internal notification failed:", error instanceof Error ? error.message : "unknown error");
      });
    }

    return res.json({
      assessmentId: created.assessment.id,
      accessToken: submissionKey,
      result: publicAuthorityAssessmentResult(result),
      emailStatus,
    });
  });

  app.post("/api/authority-value-assessments/:id/download", publicFormLimiter, async (req, res) => {
    const parsed = z.object({ accessToken: z.string().uuid() }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid report request." });
    const assessment = await storage.getAuthorityValueAssessmentById(req.params.id);
    if (!assessment) return res.status(404).json({ error: "Assessment not found." });
    const presentedHash = createHash("sha256").update(parsed.data.accessToken).digest("hex");
    const storedHash = Buffer.from(assessment.accessTokenHash);
    const expectedHash = Buffer.from(presentedHash);
    if (storedHash.length !== expectedHash.length || !timingSafeEqual(storedHash, expectedHash)) {
      return res.status(404).json({ error: "Assessment not found." });
    }
    const candidateDate = assessment.createdAt ? new Date(assessment.createdAt) : new Date();
    const submittedAt = Number.isFinite(candidateDate.getTime()) ? candidateDate : new Date();
    const reference = `BM-${submittedAt.toISOString().slice(0, 10).replace(/-/g, "")}-${assessment.id.slice(0, 6).toUpperCase()}`;
    const report = createAuthorityAssessmentReport({
      answers: { ...assessment.answers, additionalComments: assessment.additionalComments ?? "" },
      result: assessment.result as unknown as ReturnType<typeof evaluateAuthorityAssessment>,
      organisationName: assessment.organisationName,
      reference,
      submittedAt,
      siteOrigin: "https://buildmoat.co.uk",
    });
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="buildmoat-assessment-${reference.toLowerCase()}.html"`);
    return res.send(report.html);
  });

  app.post("/api/authority-value-assessments/:id/resend", publicFormLimiter, async (req, res) => {
    const parsed = z.object({ accessToken: z.string().uuid() }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid resend request." });

    const assessment = await storage.getAuthorityValueAssessmentById(req.params.id);
    if (!assessment) return res.status(404).json({ error: "Assessment not found." });
    const presentedHash = createHash("sha256").update(parsed.data.accessToken).digest("hex");
    const storedHash = Buffer.from(assessment.accessTokenHash);
    const expectedHash = Buffer.from(presentedHash);
    if (storedHash.length !== expectedHash.length || !timingSafeEqual(storedHash, expectedHash)) {
      return res.status(404).json({ error: "Assessment not found." });
    }
    if (assessment.emailAttempts >= 5) {
      return res.status(429).json({ error: "The report has reached its resend limit. Contact BuildMoat if you still need a copy." });
    }
    if (assessment.lastEmailAttemptAt && Date.now() - assessment.lastEmailAttemptAt.getTime() < 30_000) {
      return res.status(429).json({ error: "Please wait 30 seconds before trying again." });
    }

    try {
      await sendAuthorityAssessmentReport(assessment);
      await storage.updateAuthorityValueAssessmentEmail(assessment.id, "sent");
      return res.json({ emailStatus: "sent" });
    } catch (error) {
      await storage.updateAuthorityValueAssessmentEmail(assessment.id, "failed");
      console.error("Authority assessment report resend failed:", error instanceof Error ? error.message : "unknown error");
      return res.status(503).json({ error: "The report could not be emailed. Your on-screen results remain available; please try again shortly." });
    }
  });

  app.get("/api/admin/authority-value-assessments", requireAuth, async (_req, res) => {
    try {
      const records = await storage.getAuthorityValueAssessments();
      return res.json(records.map(({ accessTokenHash, submissionKey, ...record }) => record));
    } catch (error) {
      console.error("Failed to fetch authority assessments:", error instanceof Error ? error.message : "unknown error");
      return res.status(500).json({ error: "Failed to fetch assessment records." });
    }
  });

  app.patch("/api/admin/authority-value-assessments/:id/follow-up", requireAuth, async (req, res) => {
    const parsed = z.object({
      status: z.enum(["new", "contacted", "qualified", "closed", "not-a-fit"]),
    }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid follow-up status." });
    try {
      await storage.updateAuthorityValueAssessmentFollowUp(req.params.id, parsed.data.status);
      return res.json({ success: true });
    } catch (error) {
      console.error("Failed to update authority assessment follow-up:", error instanceof Error ? error.message : "unknown error");
      return res.status(500).json({ error: "Could not update follow-up status." });
    }
  });

  app.delete("/api/admin/authority-value-assessments/:id", requireAuth, async (req, res) => {
    try {
      await storage.deleteAuthorityValueAssessment(req.params.id);
      return res.json({ success: true });
    } catch (error) {
      console.error("Failed to delete authority assessment:", error instanceof Error ? error.message : "unknown error");
      return res.status(500).json({ error: "Could not delete the assessment record." });
    }
  });

  // ── SMF Accountability & AI Exposure Diagnostic ──────────────────────────────

  const PERSONAL_DOMAINS_SET = new Set([
    "gmail.com","yahoo.com","yahoo.co.uk","outlook.com","hotmail.com",
    "hotmail.co.uk","icloud.com","me.com","mac.com","proton.me","protonmail.com",
    "protonmail.ch","aol.com","live.com","msn.com","googlemail.com","ymail.com",
    "btinternet.com","sky.com","virginmedia.com","ntlworld.com","talktalk.net",
    "live.co.uk","hotmail.fr","yahoo.fr","orange.fr",
  ]);

  const SMF_PILLAR_NAMES = [
    "Pre-Commit Operating Boundaries",
    "Execution & Decision Logging",
    "Human Oversight & Escalation",
    "Dynamic Horizon & Policy Updates",
    "Third-Party & Vendor AI Accountability",
    "Emergent Event Response",
  ];

  function smfTierName(slug: string) {
    if (slug === "CRITICAL_EXPOSURE") return "Critical Exposure";
    if (slug === "MODERATE_EXPOSURE") return "Moderate Exposure";
    return "Defensible Standard";
  }

  function smfTierCtaText(slug: string) {
    if (slug === "CRITICAL_EXPOSURE") return "Book 15-minute exposure review call";
    if (slug === "MODERATE_EXPOSURE") return "Book a call OR download the Attribution Certificate template";
    return "Download Attribution Certificate + join Reasonable Steps community (PERSONAL FOLLOW-UP REQUIRED)";
  }

  // POST /api/smf-diagnostic/session — create anonymous session (no identity yet)
  app.post("/api/smf-diagnostic/session", publicFormLimiter, async (req, res) => {
    const sessionSchema = z.object({
      smfRole: z.string().min(1).max(200),
      targetPipeline: z.string().min(1).max(300),
      answers: z.array(z.object({
        points: z.number().int().min(1).max(3),
        label: z.string().min(1).max(200),
      })).length(6),
    });

    const parsed = sessionSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid payload", details: parsed.error.flatten() });
    }
    const { smfRole, targetPipeline, answers } = parsed.data;
    const totalScore = answers.reduce((s, a) => s + a.points, 0);
    const exposureTier = totalScore <= 9 ? "CRITICAL_EXPOSURE" : totalScore <= 14 ? "MODERATE_EXPOSURE" : "DEFENSIBLE_STANDARD";
    const retentionExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    try {
      const [session] = await db.insert(smfDiagnosticSessions).values({
        smfRole,
        targetPipeline,
        q1Points: answers[0].points, q1Label: answers[0].label,
        q2Points: answers[1].points, q2Label: answers[1].label,
        q3Points: answers[2].points, q3Label: answers[2].label,
        q4Points: answers[3].points, q4Label: answers[3].label,
        q5Points: answers[4].points, q5Label: answers[4].label,
        q6Points: answers[5].points, q6Label: answers[5].label,
        totalScore,
        exposureTier,
        identityLinked: false,
        retentionExpiryAt: retentionExpiry,
      }).returning();
      return res.json({ success: true, sessionId: session.id });
    } catch (err) {
      console.error("SMF diagnostic session create error:", err);
      return res.status(500).json({ error: "Failed to create session" });
    }
  });

  // POST /api/smf-diagnostic/lead — capture identity, trigger notifications
  app.post("/api/smf-diagnostic/lead", publicFormLimiter, async (req, res) => {
    const leadSchema = z.object({
      sessionId: z.string().optional(),
      smfRole: z.string().min(1).max(200),
      targetPipeline: z.string().min(1).max(300),
      answers: z.array(z.object({
        points: z.number().int().min(1).max(3),
        label: z.string().min(1).max(200),
      })).length(6),
      firstName: z.string().min(1).max(100),
      lastName: z.string().min(1).max(100),
      workEmail: z.string().email().max(300),
      firmName: z.string().min(1).max(200),
      jobTitle: z.string().min(1).max(200),
      phone: z.string().max(50).optional(),
    });

    const parsed = leadSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid payload", details: parsed.error.flatten() });
    }
    const d = parsed.data;

    // Block personal email domains
    const emailDomain = d.workEmail.split("@")[1]?.toLowerCase();
    if (!emailDomain || PERSONAL_DOMAINS_SET.has(emailDomain)) {
      return res.status(422).json({ error: "Please use your work email address." });
    }

    const totalScore = d.answers.reduce((s, a) => s + a.points, 0);
    const exposureTier = totalScore <= 9 ? "CRITICAL_EXPOSURE" : totalScore <= 14 ? "MODERATE_EXPOSURE" : "DEFENSIBLE_STANDARD";
    const tierName = smfTierName(exposureTier);
    const retentionExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    try {
      let sessionId = d.sessionId ?? null;

      // Upsert session if needed
      if (!sessionId) {
        const [session] = await db.insert(smfDiagnosticSessions).values({
          smfRole: d.smfRole,
          targetPipeline: d.targetPipeline,
          q1Points: d.answers[0].points, q1Label: d.answers[0].label,
          q2Points: d.answers[1].points, q2Label: d.answers[1].label,
          q3Points: d.answers[2].points, q3Label: d.answers[2].label,
          q4Points: d.answers[3].points, q4Label: d.answers[3].label,
          q5Points: d.answers[4].points, q5Label: d.answers[4].label,
          q6Points: d.answers[5].points, q6Label: d.answers[5].label,
          totalScore,
          exposureTier,
          identityLinked: true,
          retentionExpiryAt: retentionExpiry,
        }).returning();
        sessionId = session.id;
      } else {
        // Mark existing session as identity-linked
        await db.update(smfDiagnosticSessions)
          .set({ identityLinked: true })
          .where(eq(smfDiagnosticSessions.id, sessionId));
      }

      // Create lead record
      await db.insert(smfDiagnosticLeads).values({
        sessionId,
        firstName: d.firstName,
        lastName: d.lastName,
        workEmail: d.workEmail,
        firmName: d.firmName,
        jobTitle: d.jobTitle,
        phone: d.phone,
        consentAt: new Date(),
        retentionExpiryAt: retentionExpiry,
      });

      // Fire and forget all notifications
      (async () => {
        // ── Slack notification ──
        try {
          const slackLines = [
            `*New Lead: ${d.smfRole} Diagnostic Submission — ${d.firmName}*`,
            ``,
            `*Prospect:* ${d.firstName} ${d.lastName} (${d.jobTitle})`,
            `*Firm:* ${d.firmName}`,
            `*Email:* ${d.workEmail}`,
            `*Role Selected:* ${d.smfRole}`,
            `*Target AI Pipeline:* ${d.targetPipeline}`,
            ``,
            `*Diagnostic Summary:*`,
            `• Exposure Score: ${totalScore} / 18 (${tierName})`,
            ...d.answers.map((a, i) => `• ${SMF_PILLAR_NAMES[i]}: ${a.label}`),
            ``,
            `*Recommended CTA:* ${smfTierCtaText(exposureTier)}`,
            `_Action: View in CRM / Prepare pre-meeting diagnostic brief._`,
          ].join("\n");
          await postToSlack(slackLines);

          if (exposureTier === "DEFENSIBLE_STANDARD") {
            await postToSlack(
              `🚩 *FLAG FOR PERSONAL FOLLOW-UP:* ${d.firstName} ${d.lastName} at ${d.firmName} scored *Defensible Standard (${totalScore}/18)* on the SMF AI Exposure Diagnostic. Route directly to Emeka — do not add to generic nurture sequence.`
            );
          }
        } catch (slackErr) {
          console.error("SMF diagnostic Slack notification failed:", slackErr);
        }

        // ── Google Sheets ──
        try {
          await appendToSMFDiagnosticSheet({
            firstName: d.firstName, lastName: d.lastName,
            workEmail: d.workEmail, firmName: d.firmName, jobTitle: d.jobTitle,
            phone: d.phone,
            smfRole: d.smfRole, targetPipeline: d.targetPipeline,
            totalScore, exposureTier,
            q1Label: d.answers[0].label, q2Label: d.answers[1].label,
            q3Label: d.answers[2].label, q4Label: d.answers[3].label,
            q5Label: d.answers[4].label, q6Label: d.answers[5].label,
          });
        } catch (sheetsErr) {
          console.error("SMF diagnostic Google Sheets append failed:", sheetsErr);
        }

        // ── Beehiiv subscription ──
        try {
          const apiKey = process.env.BEEHIIV_API_KEY;
          const publicationId = process.env.BEEHIIV_PUBLICATION_ID;
          if (apiKey && publicationId) {
            const tierSlug = exposureTier.toLowerCase().replace(/_/g, "-");
            const tags = ["accountability-record", `smf-diagnostic-${tierSlug}`];
            if (exposureTier === "DEFENSIBLE_STANDARD") tags.push("smf-defensible-flag");

            const beehiivRes = await fetch(
              `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
                body: JSON.stringify({
                  email: d.workEmail,
                  reactivate_existing: true,
                  send_welcome_email: false,
                  tags,
                  custom_fields: [
                    { name: "first_name", value: d.firstName },
                    { name: "last_name", value: d.lastName },
                    { name: "job_title", value: d.jobTitle },
                    { name: "firm_name", value: d.firmName },
                    { name: "smf_role", value: d.smfRole },
                    { name: "exposure_tier", value: tierName },
                    { name: "exposure_score", value: String(totalScore) },
                  ],
                }),
              }
            );
            const beehiivData = await beehiivRes.json();
            if (beehiivRes.ok) {
              console.log(`Beehiiv subscription added for SMF diagnostic ${d.workEmail}`);
            } else {
              console.error(`Beehiiv SMF error (${beehiivRes.status}):`, JSON.stringify(beehiivData));
            }
          }
        } catch (beehiivErr) {
          console.error("SMF diagnostic Beehiiv subscription failed:", beehiivErr);
        }

        // ── SendGrid email ──
        try {
          const client = getUncachableSendGridClient();
          if (client) {
            const fromEmail = process.env.SENDGRID_FROM_EMAIL || "hello@buildmoat.co.uk";
            const tierColor = exposureTier === "CRITICAL_EXPOSURE" ? "#dc2626" : exposureTier === "MODERATE_EXPOSURE" ? "#d97706" : "#16a34a";
            const ctaHtml = exposureTier === "CRITICAL_EXPOSURE"
              ? `<a href="https://calendly.com/emekaogb/moat-audit-session" style="display:inline-block;background:#dc2626;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;font-size:14px;">Book Your Exposure Review Call</a>`
              : exposureTier === "MODERATE_EXPOSURE"
              ? `<a href="https://calendly.com/emekaogb/moat-audit-session" style="display:inline-block;background:#081B2F;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;font-size:14px;margin-right:12px;">Book a Call</a><a href="https://buildmoat.beehiiv.com/products/sm-cr-ai-attribution-certificate" style="display:inline-block;background:#d97706;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;font-size:14px;">Download Attribution Certificate</a>`
              : `<a href="https://buildmoat.beehiiv.com/products/sm-cr-ai-attribution-certificate" style="display:inline-block;background:#16a34a;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;font-size:14px;">Download Attribution Certificate</a>`;

            const pillarsHtml = d.answers.map((a, i) => {
              const icon = a.points === 1 ? "🔴" : a.points === 2 ? "🟡" : "🟢";
              return `<tr><td style="padding:10px 0;border-bottom:1px solid #F3F4F7;"><strong style="color:#081B2F;font-size:13px;">Pillar ${i + 1}: ${SMF_PILLAR_NAMES[i]}</strong><br><span style="font-size:13px;color:#374151;">${icon} ${a.label}</span></td></tr>`;
            }).join("");

            const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="font-family:'Segoe UI',sans-serif;background:#F3F4F7;margin:0;padding:24px;">
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;">
  <div style="background:#081B2F;padding:32px 40px;">
    <p style="color:#C4CCD8;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;margin:0 0 8px;">SMF AI Accountability Diagnostic</p>
    <h1 style="color:#fff;font-size:24px;margin:0;font-weight:700;">Your Exposure Diagnostic Report</h1>
  </div>
  <div style="padding:32px 40px;">
    <p style="color:#374151;font-size:15px;margin:0 0 24px;">Hello ${d.firstName},</p>
    <p style="color:#374151;font-size:15px;margin:0 0 24px;">Here is your full pillar-by-pillar breakdown for the <strong>${d.smfRole}</strong> role, assessed against the <strong>${d.targetPipeline}</strong> pipeline.</p>

    <div style="background:#F3F4F7;border-radius:8px;padding:20px 24px;margin-bottom:24px;display:flex;align-items:center;gap:16px;">
      <div>
        <p style="margin:0 0 4px;font-size:12px;color:#6B7280;text-transform:uppercase;letter-spacing:0.1em;font-weight:600;">Exposure Score</p>
        <p style="margin:0;font-size:36px;font-weight:800;color:#081B2F;">${totalScore}<span style="font-size:18px;color:#6B7280;font-weight:400;"> /18</span></p>
      </div>
      <div style="margin-left:auto;">
        <span style="background:${tierColor}22;color:${tierColor};padding:6px 14px;border-radius:20px;font-size:13px;font-weight:700;">${tierName}</span>
      </div>
    </div>

    <h2 style="color:#081B2F;font-size:17px;margin:0 0 16px;">Pillar Breakdown</h2>
    <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${pillarsHtml}</table>

    <div style="margin-top:28px;padding:24px;background:#F9FAFB;border-radius:8px;text-align:center;">
      <p style="font-weight:700;color:#081B2F;margin:0 0 16px;">Recommended Next Step</p>
      ${ctaHtml}
    </div>
  </div>
  <div style="padding:20px 40px;border-top:1px solid #F3F4F7;">
    <p style="font-size:11px;color:#9CA3AF;margin:0;line-height:1.6;">This diagnostic is a self-assessment tool for directional guidance only. It does not constitute regulatory, compliance, or legal advice, and completing it does not evidence compliance with SM&CR or any other regulatory obligation. Your data is retained for 30 days per our privacy policy.</p>
  </div>
</div>
</body></html>`;

            await (client as any).send({
              to: d.workEmail,
              from: { email: fromEmail, name: "BuildMoat" },
              subject: `Your SMF AI Exposure Diagnostic Report – ${tierName}`,
              text: `Your SMF AI Exposure Diagnostic: Score ${totalScore}/18 — ${tierName}. Visit buildmoat.co.uk/contact for more.`,
              html,
            });
            console.log(`SMF diagnostic report email sent to ${d.workEmail}`);
          }
        } catch (emailErr) {
          console.error("SMF diagnostic email failed:", emailErr);
        }
      })();

      return res.json({ success: true });
    } catch (err) {
      console.error("SMF diagnostic lead create error:", err);
      return res.status(500).json({ error: "Failed to save diagnostic. Please try again." });
    }
  });

  // POST /api/smf-diagnostic/purge-expired — TTL cleanup (gated by BUILDMOAT_API_KEY)
  app.post("/api/smf-diagnostic/purge-expired", async (req, res) => {
    const apiKey = process.env.BUILDMOAT_API_KEY;
    const provided = req.headers["x-api-key"] || req.body?.apiKey;
    if (!apiKey || provided !== apiKey) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    try {
      const now = new Date();
      const deletedLeads = await db.delete(smfDiagnosticLeads)
        .where(lt(smfDiagnosticLeads.retentionExpiryAt, now))
        .returning({ id: smfDiagnosticLeads.id });
      const deletedSessions = await db.delete(smfDiagnosticSessions)
        .where(and(lt(smfDiagnosticSessions.retentionExpiryAt, now), eq(smfDiagnosticSessions.identityLinked, false)))
        .returning({ id: smfDiagnosticSessions.id });
      return res.json({
        success: true,
        purgedLeads: deletedLeads.length,
        purgedAnonymousSessions: deletedSessions.length,
      });
    } catch (err) {
      console.error("SMF diagnostic purge error:", err);
      return res.status(500).json({ error: "Purge failed" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
