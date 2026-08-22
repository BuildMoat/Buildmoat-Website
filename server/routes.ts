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

        const baseUrl = process.env.APP_BASE_URL || `https://${process.env.REPLIT_DOMAINS?.split(",")[0] || "buildmoat.co.uk"}`;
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
              text: `Your SMF AI Exposure Diagnostic: Score ${totalScore}/18 — ${tierName}. Visit buildmoat.co.uk/smf-diagnostic for more.`,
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
