import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import sgMail from "@sendgrid/mail";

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

  const httpServer = createServer(app);

  return httpServer;
}
