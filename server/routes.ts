import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import sgMail from "@sendgrid/mail";
import { insertLeadSchema, insertAssessmentSchema, insertAssessmentAnswerSchema } from "@shared/schema";
import { getScoreBand } from "@shared/assessmentQuestions";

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

function getAssessmentEmailTemplate(
  firstName: string,
  score: number,
  scoreBand: string,
  companyName: string
): { subject: string; text: string; html: string } {
  const templates = {
    vulnerable: {
      subject: `Your MOAT Score: ${score}/100 - Urgent Action Required`,
      intro: "Your assessment reveals significant vulnerability to AI disruption and competitive pressure.",
      recommendation: `With a score of ${score}, your business is at high risk of commoditization. The good news? You're taking the first step by understanding where you stand. Most businesses in your position have 18-24 months to build defensibility before AI catches up.`,
      nextSteps: [
        "Focus immediately on building customer relationships that transcend your product",
        "Identify which customers could become brand advocates",
        "Start documenting your unique methodology that competitors cannot easily replicate",
        "Consider how you can create community around shared values, not just shared needs"
      ],
      urgency: "This score indicates high urgency. The time to act is now."
    },
    developing: {
      subject: `Your MOAT Score: ${score}/100 - Strengthen Your Foundation`,
      intro: "Your assessment shows you have some competitive advantages, but significant opportunities to strengthen your moat.",
      recommendation: `With a score of ${score}, you've built some defensibility, but there's substantial room for improvement. You likely have strong products or services, but may be relying too heavily on features that AI can replicate. The opportunity is to shift from transactional relationships to community-based loyalty.`,
      nextSteps: [
        "Identify your most loyal customers and understand what drives their loyalty beyond product features",
        "Develop a clear mission and values that resonate with your ideal customers",
        "Create opportunities for customers to connect with each other, not just with you",
        "Document and formalize your unique approach or methodology"
      ],
      urgency: "You have a foundation to build on. Act within the next 6-12 months."
    },
    strong: {
      subject: `Your MOAT Score: ${score}/100 - Strong Position, Keep Building`,
      intro: "Your assessment reveals a strong competitive moat with excellent foundations for AI-proof defensibility.",
      recommendation: `With a score of ${score}, you've built solid defensibility. You likely have strong customer relationships and some community elements. The opportunity is to deepen these advantages and make them even more systematic and sustainable.`,
      nextSteps: [
        "Systematize how you build and maintain community relationships",
        "Create formal programs that encourage customers to advocate for you",
        "Document case studies that demonstrate your unique approach",
        "Look for opportunities to deepen the shared identity among your customers"
      ],
      urgency: "You're in a strong position. Continue building systematically."
    },
    excellent: {
      subject: `Your MOAT Score: ${score}/100 - Exceptional AI-Proof Moat`,
      intro: "Your assessment reveals an exceptional, highly defensible business with strong AI-proof competitive advantages.",
      recommendation: `With a score of ${score}, you've built what most businesses aspire to - a genuine competitive moat based on community and relationships. Your customers likely see you as part of their identity, not just a vendor. The opportunity is to document, systematize, and potentially teach others your approach.`,
      nextSteps: [
        "Document your community-building methodology for internal training",
        "Measure and track community health metrics systematically",
        "Consider how you can help customers build even deeper connections",
        "Explore opportunities to expand into adjacent markets using your community as a foundation"
      ],
      urgency: "You're exceptional. Focus on maintaining and expanding what works."
    }
  };

  const template = templates[scoreBand as keyof typeof templates];

  const text = `
Hi ${firstName},

Thank you for completing the Build Moat Assessment. Here are your results:

YOUR MOAT SCORE: ${score}/100 (${scoreBand.toUpperCase()})

${template.intro}

WHAT THIS MEANS FOR ${companyName}:

${template.recommendation}

RECOMMENDED NEXT STEPS:

${template.nextSteps.map((step, idx) => `${idx + 1}. ${step}`).join('\n\n')}

${template.urgency}

READY TO BUILD YOUR MOAT?

We help founder-led businesses like ${companyName} build AI-proof competitive advantages through strategic community design.

Book a free MOAT Fit Call to discuss your specific situation:
https://calendly.com/emekaogb/moat-fit-call

Best regards,
Emeka
Founder, Build Moat
  `.trim();

  const html = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h1 style="color: #000; border-bottom: 3px solid #000; padding-bottom: 15px; margin-bottom: 25px;">
    Your MOAT Assessment Results
  </h1>
  
  <p style="font-size: 16px; line-height: 1.6;">Hi ${escapeHtml(firstName)},</p>
  
  <p style="font-size: 16px; line-height: 1.6;">
    Thank you for completing the Build Moat Assessment. Here are your results:
  </p>
  
  <div style="background: #f5f5f5; border-left: 5px solid #000; padding: 20px; margin: 25px 0;">
    <h2 style="color: #000; margin-top: 0;">YOUR MOAT SCORE: ${score}/100</h2>
    <p style="font-size: 18px; font-weight: bold; margin: 10px 0;">${scoreBand.toUpperCase()}</p>
  </div>
  
  <p style="font-size: 16px; line-height: 1.6;">
    ${template.intro}
  </p>
  
  <h3 style="color: #000; margin-top: 30px;">What This Means for ${escapeHtml(companyName)}:</h3>
  <p style="font-size: 15px; line-height: 1.6;">
    ${template.recommendation}
  </p>
  
  <h3 style="color: #000; margin-top: 30px;">Recommended Next Steps:</h3>
  <ol style="font-size: 15px; line-height: 1.8;">
    ${template.nextSteps.map(step => `<li>${step}</li>`).join('')}
  </ol>
  
  <div style="background: #fff3cd; border-left: 5px solid #ffc107; padding: 15px; margin: 25px 0;">
    <p style="font-weight: bold; margin: 0;">${template.urgency}</p>
  </div>
  
  <h3 style="color: #000; margin-top: 30px;">Ready to Build Your Moat?</h3>
  <p style="font-size: 15px; line-height: 1.6;">
    We help founder-led businesses like ${escapeHtml(companyName)} build AI-proof competitive 
    advantages through strategic community design.
  </p>
  
  <div style="text-align: center; margin: 30px 0;">
    <a href="https://calendly.com/emekaogb/moat-fit-call" 
       style="display: inline-block; background: #000; color: #fff; padding: 15px 40px; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px;">
      Book a MOAT Fit Call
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

export async function registerRoutes(app: Express): Promise<Server> {
  // Newsletter subscription endpoint
  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const result = subscribeSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid email address" 
        });
      }

      const { email } = result.data;
      
      // Get Beehiiv API credentials from environment
      const apiKey = process.env.BEEHIIV_API_KEY;
      const publicationId = process.env.BEEHIIV_PUBLICATION_ID;

      if (!apiKey || !publicationId) {
        console.error("Beehiiv credentials not configured");
        return res.status(500).json({ 
          error: "Newsletter service not configured" 
        });
      }

      // Call Beehiiv API to subscribe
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
            utm_source: "website_footer",
            double_opt_in_override: "not_set"
          })
        }
      );

      if (!beehiivResponse.ok) {
        const errorData = await beehiivResponse.json();
        console.error("Beehiiv API error:", errorData);
        return res.status(500).json({ 
          error: "Failed to subscribe. Please try again." 
        });
      }

      return res.json({ 
        success: true,
        message: "Successfully subscribed to The Moat newsletter!" 
      });
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      return res.status(500).json({ 
        error: "An unexpected error occurred" 
      });
    }
  });

  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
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
      
      // Get SendGrid API key from environment
      const sendgridApiKey = process.env.SENDGRID_API_KEY;

      if (!sendgridApiKey) {
        console.error("SendGrid API key not configured");
        return res.status(500).json({ 
          error: "Email service not configured" 
        });
      }

      // Configure SendGrid
      sgMail.setApiKey(sendgridApiKey);

      // Prepare email content with HTML escaping for security
      const emailContent = {
        to: "hello@buildmoat.co.uk",
        from: "hello@buildmoat.co.uk", // Must be a verified sender in SendGrid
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

      // Send email via SendGrid
      await sgMail.send(emailContent);

      return res.json({ 
        success: true,
        message: "Message sent successfully!" 
      });
    } catch (error) {
      console.error("Contact form error:", error);
      return res.status(500).json({ 
        error: "Failed to send message. Please try again or email us directly." 
      });
    }
  });

  // Assessment submission endpoint
  app.post("/api/assessments", async (req, res) => {
    try {
      const assessmentSchema = z.object({
        lead: insertLeadSchema,
        answers: z.array(z.object({
          questionNumber: z.number().min(1).max(20),
          selectedOptionIndex: z.number().min(0).max(4)
        }))
      });

      const result = assessmentSchema.safeParse(req.body);
      
      if (!result.success) {
        console.error("Assessment validation error:", result.error);
        return res.status(400).json({ 
          error: "Invalid assessment data" 
        });
      }

      const { lead, answers } = result.data;

      // Verify all 20 questions are answered exactly once
      const questionNumbers = answers.map(a => a.questionNumber);
      const uniqueQuestions = new Set(questionNumbers);
      
      if (uniqueQuestions.size !== 20 || questionNumbers.length !== 20) {
        return res.status(400).json({ 
          error: "All 20 questions must be answered exactly once" 
        });
      }

      // Verify question numbers are 1-20
      const expectedQuestions = new Set(Array.from({ length: 20 }, (_, i) => i + 1));
      const hasAllQuestions = Array.from(expectedQuestions).every(num => uniqueQuestions.has(num));
      
      if (!hasAllQuestions) {
        return res.status(400).json({ 
          error: "Invalid question numbers" 
        });
      }

      // Import assessment questions for server-side validation
      const { assessmentQuestions } = await import("@shared/assessmentQuestions");

      // Validate and recalculate scores server-side
      const validatedAnswers = answers.map(answer => {
        const question = assessmentQuestions.find(q => q.number === answer.questionNumber);
        
        if (!question) {
          throw new Error(`Invalid question number: ${answer.questionNumber}`);
        }

        if (answer.selectedOptionIndex < 0 || answer.selectedOptionIndex >= question.options.length) {
          throw new Error(`Invalid option index for question ${answer.questionNumber}`);
        }

        const selectedOption = question.options[answer.selectedOptionIndex];
        
        return {
          questionNumber: answer.questionNumber,
          category: question.category,
          selectedOption: selectedOption.text,
          points: selectedOption.points
        };
      });

      // Calculate total score from validated answers
      const totalScore = validatedAnswers.reduce((sum, answer) => sum + answer.points, 0);
      const scoreBand = getScoreBand(totalScore);

      // Create lead in database
      const createdLead = await storage.createLead(lead);

      // Create assessment record
      const assessment = await storage.createAssessment({
        leadId: createdLead.id,
        totalScore,
        scoreBand,
        emailStatus: "pending"
      });

      // Create assessment answers using validated data
      const answerRecords = validatedAnswers.map(answer => ({
        assessmentId: assessment.id,
        questionNumber: answer.questionNumber,
        category: answer.category,
        selectedOption: answer.selectedOption,
        points: answer.points
      }));

      await storage.createAssessmentAnswers(answerRecords);

      // Send email via SendGrid
      const sendgridApiKey = process.env.SENDGRID_API_KEY;

      if (!sendgridApiKey) {
        console.error("SendGrid API key not configured");
        await storage.updateAssessmentEmailStatus(assessment.id, "failed");
        return res.status(500).json({ 
          error: "Email service not configured" 
        });
      }

      try {
        sgMail.setApiKey(sendgridApiKey);

        const emailTemplate = getAssessmentEmailTemplate(
          lead.firstName,
          totalScore,
          scoreBand,
          lead.companyName
        );

        const emailContent = {
          to: lead.email,
          from: "hello@buildmoat.co.uk",
          subject: emailTemplate.subject,
          text: emailTemplate.text,
          html: emailTemplate.html
        };

        await sgMail.send(emailContent);
        await storage.updateAssessmentEmailStatus(assessment.id, "sent");

        console.log(`Assessment email sent to ${lead.email} with score ${totalScore}`);
      } catch (emailError) {
        console.error("Failed to send assessment email:", emailError);
        await storage.updateAssessmentEmailStatus(assessment.id, "failed");
      }

      return res.json({ 
        success: true,
        totalScore,
        scoreBand
      });
    } catch (error) {
      console.error("Assessment submission error:", error);
      return res.status(500).json({ 
        error: "Failed to process assessment. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
