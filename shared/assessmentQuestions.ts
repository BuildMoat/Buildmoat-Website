export interface AssessmentOption {
  text: string;
  points: number;
}

export interface AssessmentQuestion {
  number: number;
  section: "threat" | "moat";
  category: string;
  question: string;
  options?: AssessmentOption[]; // For threat questions (multiple choice)
  scaleType?: "1-10"; // For MOAT questions (slider)
}

// SECTION 1: THREAT ASSESSMENT (10 Questions)
// Questions 1-10, each worth up to 10 points = 100 total
export const threatQuestions: AssessmentQuestion[] = [
  {
    number: 1,
    section: "threat",
    category: "Threat Assessment",
    question: "How long does it take competitors to replicate your key features?",
    options: [
      { text: "12+ months / They haven't been able to replicate them", points: 1 },
      { text: "6-12 months", points: 3 },
      { text: "3-6 months", points: 6 },
      { text: "1-3 months", points: 8 },
      { text: "Less than 1 month / Differentiation is minimal", points: 10 }
    ]
  },
  {
    number: 2,
    section: "threat",
    category: "Threat Assessment",
    question: "How many AI-powered competitors have entered your space in the last 12 months?",
    options: [
      { text: "None that I'm aware of", points: 1 },
      { text: "1-2", points: 4 },
      { text: "3-5", points: 7 },
      { text: "6-10", points: 9 },
      { text: "10+ or losing count", points: 10 }
    ]
  },
  {
    number: 3,
    section: "threat",
    category: "Threat Assessment",
    question: "If a well-funded solo founder with AI tools (Cursor, Claude, ChatGPT) launched in your category tomorrow, how threatened would you be?",
    options: [
      { text: "Not at all—our advantage is structural and unreplicable", points: 1 },
      { text: "Slightly—they'd struggle to scale what we've built", points: 3 },
      { text: "Moderately—they could capture a niche segment", points: 6 },
      { text: "Significantly—they could replicate our core value prop", points: 9 },
      { text: "Extremely—this is already happening", points: 10 }
    ]
  },
  {
    number: 4,
    section: "threat",
    category: "Threat Assessment",
    question: "In customer comparison conversations, how often do features/capabilities determine the purchase decision?",
    options: [
      { text: "Rarely—customers choose us for identity/mission/community", points: 1 },
      { text: "Sometimes—features matter but aren't the deciding factor", points: 3 },
      { text: "Often—features heavily influence the decision", points: 6 },
      { text: "Usually—we win or lose on feature comparison", points: 9 },
      { text: "Always—it's purely a features/price decision", points: 10 }
    ]
  },
  {
    number: 5,
    section: "threat",
    category: "Threat Assessment",
    question: "If a competitor launched tomorrow with 20% better features at the same price, what percentage of your customers would you lose?",
    options: [
      { text: "Less than 5%—our community/relationships are sticky", points: 1 },
      { text: "5-15%—most would stay due to switching costs", points: 4 },
      { text: "15-30%—features matter significantly", points: 7 },
      { text: "30-50%—we'd be in serious trouble", points: 9 },
      { text: "50%+—we'd face existential crisis", points: 10 }
    ]
  },
  {
    number: 6,
    section: "threat",
    category: "Threat Assessment",
    question: "Your Customer Acquisition Cost over the last 12 months has:",
    options: [
      { text: "Decreased significantly (organic growth accelerating)", points: 1 },
      { text: "Decreased slightly or stayed flat", points: 3 },
      { text: "Increased 10-30%", points: 6 },
      { text: "Increased 30-75%", points: 9 },
      { text: "Increased 75%+ or is unsustainable", points: 10 }
    ]
  },
  {
    number: 7,
    section: "threat",
    category: "Threat Assessment",
    question: "What percentage of your new customers come from unprompted customer referrals?",
    options: [
      { text: "30%+", points: 1 },
      { text: "15-30%", points: 3 },
      { text: "5-15%", points: 6 },
      { text: "1-5%", points: 9 },
      { text: "Less than 1%", points: 10 }
    ]
  },
  {
    number: 8,
    section: "threat",
    category: "Threat Assessment",
    question: "What percentage of your competitive advantage comes from features/capabilities vs. community/relationships/brand?",
    options: [
      { text: "20% features / 80% community-brand", points: 1 },
      { text: "40% features / 60% community-brand", points: 4 },
      { text: "60% features / 40% community-brand", points: 7 },
      { text: "80% features / 20% community-brand", points: 9 },
      { text: "90%+ features / community-brand is minimal", points: 10 }
    ]
  },
  {
    number: 9,
    section: "threat",
    category: "Threat Assessment",
    question: "How would you describe your customers' price sensitivity?",
    options: [
      { text: "Very low—they'd pay premium because of who we are", points: 1 },
      { text: "Low—price matters but isn't primary factor", points: 3 },
      { text: "Moderate—price is important consideration", points: 6 },
      { text: "High—10-15% price difference would cause switching", points: 9 },
      { text: "Extreme—they'll leave for any better price", points: 10 }
    ]
  },
  {
    number: 10,
    section: "threat",
    category: "Threat Assessment",
    question: "When you discuss competitive threats in leadership meetings, what's the primary focus?",
    options: [
      { text: "How to deepen our community moat and tribal identity", points: 1 },
      { text: "Balance of community building and feature development", points: 3 },
      { text: "Mostly feature roadmap and competitive feature parity", points: 6 },
      { text: "Almost entirely feature/price competition", points: 9 },
      { text: "Crisis management—we're being commoditized rapidly", points: 10 }
    ]
  }
];

// SECTION 2: MOAT POTENTIAL (20 Questions)
// Questions 11-30, each rated 1-10 = 200 total
export const moatQuestions: AssessmentQuestion[] = [
  // MISSION ALIGNMENT (Questions 11-15)
  {
    number: 11,
    section: "moat",
    category: "Mission Alignment",
    question: "Your most loyal customers share a common worldview or belief system that goes beyond just using your product.",
    scaleType: "1-10"
  },
  {
    number: 12,
    section: "moat",
    category: "Mission Alignment",
    question: "Your customers would describe your company's mission in similar terms to how you describe it.",
    scaleType: "1-10"
  },
  {
    number: 13,
    section: "moat",
    category: "Mission Alignment",
    question: "Customers choose you because you represent their values, not just because of your features or price.",
    scaleType: "1-10"
  },
  {
    number: 14,
    section: "moat",
    category: "Mission Alignment",
    question: "You can clearly articulate what your customers believe that your competitors' customers don't.",
    scaleType: "1-10"
  },
  {
    number: 15,
    section: "moat",
    category: "Mission Alignment",
    question: "Customers have described you as \"getting it\" or \"understanding what we're about\" beyond the product.",
    scaleType: "1-10"
  },
  // ORGANIC LEADERSHIP (Questions 16-20)
  {
    number: 16,
    section: "moat",
    category: "Organic Leadership",
    question: "You can name at least 20 customers who actively advocate for you without being paid or incentivized.",
    scaleType: "1-10"
  },
  {
    number: 17,
    section: "moat",
    category: "Organic Leadership",
    question: "Customers create content (posts, videos, articles, tutorials) about your product without you asking.",
    scaleType: "1-10"
  },
  {
    number: 18,
    section: "moat",
    category: "Organic Leadership",
    question: "Your power users actively teach other users how to get value from your product, without your prompting.",
    scaleType: "1-10"
  },
  {
    number: 19,
    section: "moat",
    category: "Organic Leadership",
    question: "Customers defend you in online comparisons, review threads, or competitive discussions.",
    scaleType: "1-10"
  },
  {
    number: 20,
    section: "moat",
    category: "Organic Leadership",
    question: "Advocates have built businesses, content platforms, or tools around your product ecosystem.",
    scaleType: "1-10"
  },
  // AUTHENTIC ENGAGEMENT (Questions 21-25)
  {
    number: 21,
    section: "moat",
    category: "Authentic Engagement",
    question: "Your customers connect with EACH OTHER because of your product, not just with your company.",
    scaleType: "1-10"
  },
  {
    number: 22,
    section: "moat",
    category: "Authentic Engagement",
    question: "Engagement happens between customers that you didn't initiate, prompt, or orchestrate.",
    scaleType: "1-10"
  },
  {
    number: 23,
    section: "moat",
    category: "Authentic Engagement",
    question: "Your customers have created inside jokes, memes, traditions, or cultural artifacts about your product.",
    scaleType: "1-10"
  },
  {
    number: 24,
    section: "moat",
    category: "Authentic Engagement",
    question: "Your community has developed its own language, terminology, or phrases that outsiders wouldn't understand.",
    scaleType: "1-10"
  },
  {
    number: 25,
    section: "moat",
    category: "Authentic Engagement",
    question: "Your engagement metrics reflect genuine human connection, not just gamified or automated actions.",
    scaleType: "1-10"
  },
  // TRIBAL IDENTITY (Questions 26-30)
  {
    number: 26,
    section: "moat",
    category: "Tribal Identity",
    question: "Customers say \"I'm a [Your Company] person\" rather than \"I use [Your Company]\".",
    scaleType: "1-10"
  },
  {
    number: 27,
    section: "moat",
    category: "Tribal Identity",
    question: "Your customers have a name for themselves (like \"Notion nerds\" or \"Peloton riders\").",
    scaleType: "1-10"
  },
  {
    number: 28,
    section: "moat",
    category: "Tribal Identity",
    question: "Using your product is part of your customers' identity, not just their workflow or toolkit.",
    scaleType: "1-10"
  },
  {
    number: 29,
    section: "moat",
    category: "Tribal Identity",
    question: "Customers see themselves as a certain TYPE of person because they use your product.",
    scaleType: "1-10"
  },
  {
    number: 30,
    section: "moat",
    category: "Tribal Identity",
    question: "If customers stopped using your product, they'd feel identity loss, not just utility loss.",
    scaleType: "1-10"
  }
];

// Combine all questions in order
export const assessmentQuestions: AssessmentQuestion[] = [
  ...threatQuestions,
  ...moatQuestions
];

// Score band functions for Threat Score (0-100)
export const getThreatScoreBand = (score: number): string => {
  if (score >= 76) return "critical";
  if (score >= 51) return "high";
  if (score >= 26) return "moderate";
  return "low";
};

export const threatScoreBandInfo = {
  low: {
    title: "LOW THREAT",
    range: "0-25",
    description: "Stable position, not immediate disruption",
    color: "text-green-600"
  },
  moderate: {
    title: "MODERATE THREAT",
    range: "26-50",
    description: "Warning signs appearing, action needed",
    color: "text-yellow-600"
  },
  high: {
    title: "HIGH THREAT",
    range: "51-75",
    description: "Serious vulnerability, urgent action required",
    color: "text-orange-600"
  },
  critical: {
    title: "CRITICAL THREAT",
    range: "76-100",
    description: "Existential crisis, emergency response needed",
    color: "text-red-600"
  }
};

// Score band functions for MOAT Score (0-200)
export const getMoatScoreBand = (score: number): string => {
  if (score >= 151) return "leader";
  if (score >= 101) return "strong";
  if (score >= 51) return "emerging";
  return "none";
};

export const moatScoreBandInfo = {
  none: {
    title: "NO FOUNDATION",
    range: "0-50",
    description: "Starting from scratch",
    color: "text-red-600"
  },
  emerging: {
    title: "EMERGING POTENTIAL",
    range: "51-100",
    description: "Some elements exist",
    color: "text-yellow-600"
  },
  strong: {
    title: "STRONG FOUNDATION",
    range: "101-150",
    description: "Significant capabilities",
    color: "text-blue-600"
  },
  leader: {
    title: "CATEGORY LEADER",
    range: "151-200",
    description: "Exceptional community moat",
    color: "text-green-600"
  }
};

// Legacy function for backward compatibility (returns combined interpretation)
export const getScoreBand = (threatScore: number, moatScore: number): string => {
  const threat = getThreatScoreBand(threatScore);
  const moat = getMoatScoreBand(moatScore);
  
  // Return a combined band based on both scores
  if (threat === "critical" || moat === "none") return "existential";
  if (threat === "high" || moat === "emerging") return "critical";
  if (threat === "moderate" && moat === "strong") return "defensible";
  if (threat === "low" && moat === "leader") return "fortress";
  return "vulnerable";
};

export const scoreBandInfo = {
  existential: {
    title: "EXISTENTIAL THREAT",
    range: "Critical Threat + No Foundation",
    description: "Your business is in serious danger. You have essentially no defensible advantages against AI commoditization or competitive pressure.",
    color: "text-red-700"
  },
  critical: {
    title: "CRITICAL",
    range: "High Threat + Emerging Potential",
    description: "Your business is highly vulnerable to AI disruption and competitive pressure. You're likely competing primarily on price or easily-replicable features.",
    color: "text-red-600"
  },
  vulnerable: {
    title: "VULNERABLE",
    range: "Mixed Threat + MOAT Levels",
    description: "Your business has concerning vulnerabilities. You're likely competing more on product/price than community/identity.",
    color: "text-orange-600"
  },
  defensible: {
    title: "DEFENSIBLE",
    range: "Moderate Threat + Strong Foundation",
    description: "You have good fundamentals and some defensible advantages. You're building community elements, but there's room to strengthen your moat.",
    color: "text-blue-600"
  },
  fortress: {
    title: "FORTRESS",
    range: "Low Threat + Category Leader",
    description: "Congratulations. You've built a genuinely defensible business. Your competitive advantages are rooted in community, relationships, and shared identity—the things AI cannot replicate.",
    color: "text-green-600"
  }
};
