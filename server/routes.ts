import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const subscribeSchema = z.object({
  email: z.string().email("Invalid email address")
});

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

  const httpServer = createServer(app);

  return httpServer;
}
