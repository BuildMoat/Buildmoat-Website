export interface AssessmentOption {
  text: string;
  points: number;
}

export interface AssessmentQuestion {
  number: number;
  category: string;
  question: string;
  options: AssessmentOption[];
}

export const assessmentQuestions: AssessmentQuestion[] = [
  {
    number: 1,
    category: "Customer Acquisition & Loyalty",
    question: "What is your current Customer Acquisition Cost (CAC) trend?",
    options: [
      { text: "Declining (we're getting more efficient)", points: 5 },
      { text: "Stable (roughly the same year-over-year)", points: 3 },
      { text: "Rising slowly (10-30% increase annually)", points: 1 },
      { text: "Rising significantly (30%+ increase annually)", points: 0 },
      { text: "I don't track this metric", points: 0 }
    ]
  },
  {
    number: 2,
    category: "Customer Acquisition & Loyalty",
    question: "How do most of your new customers find you?",
    options: [
      { text: "Referrals from existing customers (organic word-of-mouth)", points: 5 },
      { text: "Content/thought leadership (inbound)", points: 4 },
      { text: "Direct outreach/sales team", points: 2 },
      { text: "Paid advertising", points: 1 },
      { text: "Mix of paid channels with declining efficiency", points: 0 }
    ]
  },
  {
    number: 3,
    category: "Customer Acquisition & Loyalty",
    question: "What percentage of your customers would actively recommend you to others?",
    options: [
      { text: "60%+ would enthusiastically recommend us", points: 5 },
      { text: "40-60% would recommend us", points: 3 },
      { text: "20-40% would recommend us", points: 2 },
      { text: "Under 20% would recommend us", points: 1 },
      { text: "I don't know", points: 0 }
    ]
  },
  {
    number: 4,
    category: "Customer Acquisition & Loyalty",
    question: "If a competitor offered your customers 20% discount, what would happen?",
    options: [
      { text: "Almost no one would switch", points: 5 },
      { text: "Less than 10% would switch", points: 4 },
      { text: "10-30% would switch", points: 2 },
      { text: "30-50% would switch", points: 1 },
      { text: "Most would seriously consider switching", points: 0 }
    ]
  },
  {
    number: 5,
    category: "Customer Acquisition & Loyalty",
    question: "How would you describe your customer relationships?",
    options: [
      { text: "They see us as part of their identity/community", points: 5 },
      { text: "They're loyal advocates who recruit others", points: 4 },
      { text: "They're satisfied repeat customers", points: 2 },
      { text: "They're transactional - buy when they need us", points: 1 },
      { text: "High churn, constantly replacing customers", points: 0 }
    ]
  },
  {
    number: 6,
    category: "Competitive Differentiation",
    question: "What makes your business unique compared to competitors?",
    options: [
      { text: "Our community/customer relationships (human connection)", points: 5 },
      { text: "Our brand/values/mission alignment", points: 4 },
      { text: "Our proprietary methodology or approach", points: 3 },
      { text: "Our product features or technology", points: 1 },
      { text: "Mainly our price or convenience", points: 0 }
    ]
  },
  {
    number: 7,
    category: "Competitive Differentiation",
    question: "Could AI replicate your core competitive advantage within 24 months?",
    options: [
      { text: "No - our advantage is fundamentally human (relationships/community)", points: 5 },
      { text: "Partially - some aspects are AI-proof", points: 3 },
      { text: "Mostly - AI could replicate most of what we do", points: 1 },
      { text: "Yes - AI will likely commoditize our main advantages", points: 0 },
      { text: "I haven't thought about this", points: 0 }
    ]
  },
  {
    number: 8,
    category: "Competitive Differentiation",
    question: "How do you primarily compete in your market?",
    options: [
      { text: "On shared values/identity with customers", points: 5 },
      { text: "On unique approach/methodology", points: 4 },
      { text: "On quality and customer experience", points: 2 },
      { text: "On features and functionality", points: 1 },
      { text: "On price", points: 0 }
    ]
  },
  {
    number: 9,
    category: "Competitive Differentiation",
    question: "How easily could competitors copy what you do?",
    options: [
      { text: "Extremely difficult - requires community/relationships", points: 5 },
      { text: "Difficult - requires unique insight/approach", points: 4 },
      { text: "Moderately difficult - requires time/resources", points: 2 },
      { text: "Fairly easy - mainly execution", points: 1 },
      { text: "Very easy - technology/features can be copied", points: 0 }
    ]
  },
  {
    number: 10,
    category: "Competitive Differentiation",
    question: "What happens when competitors lower their prices?",
    options: [
      { text: "Our customers don't care, loyalty is irrational", points: 5 },
      { text: "Minor impact, most customers stay", points: 4 },
      { text: "Some customers consider switching", points: 2 },
      { text: "Significant pressure to match prices", points: 1 },
      { text: "We're forced into price wars", points: 0 }
    ]
  },
  {
    number: 11,
    category: "Community & Belonging",
    question: "Do you currently have a customer community?",
    options: [
      { text: "Yes, thriving with organic engagement and member-led activity", points: 5 },
      { text: "Yes, active with moderate engagement", points: 3 },
      { text: "Yes, but struggling with low engagement", points: 1 },
      { text: "No, but we're building one", points: 2 },
      { text: "No, and haven't considered it", points: 0 }
    ]
  },
  {
    number: 12,
    category: "Community & Belonging",
    question: "How do your customers identify with your brand?",
    options: [
      { text: "It's part of their identity - they display/advocate proudly", points: 5 },
      { text: "They feel strong connection to our values/mission", points: 4 },
      { text: "They like us and trust us", points: 3 },
      { text: "They think we're good at what we do", points: 2 },
      { text: "It's purely transactional", points: 0 }
    ]
  },
  {
    number: 13,
    category: "Community & Belonging",
    question: "Do your customers connect with each other (not just with you)?",
    options: [
      { text: "Yes, frequently - they've built relationships through us", points: 5 },
      { text: "Yes, occasionally - we facilitate some connections", points: 3 },
      { text: "Rarely - mostly individual relationships with us", points: 1 },
      { text: "No - they only interact with our company", points: 0 },
      { text: "I don't know", points: 0 }
    ]
  },
  {
    number: 14,
    category: "Community & Belonging",
    question: "What shared belief unites your customers beyond your product?",
    options: [
      { text: "Strong shared belief/values that transcend our product", points: 5 },
      { text: "Some shared values align with our mission", points: 3 },
      { text: "They share interest in our category/solution", points: 2 },
      { text: "Mainly shared need for what we sell", points: 1 },
      { text: "No shared belief, just transactional needs", points: 0 }
    ]
  },
  {
    number: 15,
    category: "Community & Belonging",
    question: "If you disappeared tomorrow, would your customers organize to recreate what you built?",
    options: [
      { text: "Absolutely - the community would self-organize", points: 5 },
      { text: "Probably - core members would try", points: 3 },
      { text: "Maybe - a few people might try", points: 1 },
      { text: "No - they'd just find alternatives", points: 0 },
      { text: "I don't know", points: 0 }
    ]
  },
  {
    number: 16,
    category: "Strategic Positioning",
    question: "How clear is your positioning to your ideal customer?",
    options: [
      { text: "Crystal clear - they immediately 'get' who we're for", points: 5 },
      { text: "Mostly clear - some explanation needed", points: 3 },
      { text: "Somewhat clear - requires significant explanation", points: 2 },
      { text: "Unclear - we struggle to articulate it", points: 1 },
      { text: "Very unclear - we're for 'everyone'", points: 0 }
    ]
  },
  {
    number: 17,
    category: "Strategic Positioning",
    question: "What percentage of your target market could articulate what you stand for?",
    options: [
      { text: "60%+ could clearly explain our mission/values", points: 5 },
      { text: "40-60% have some idea", points: 3 },
      { text: "20-40% might know", points: 2 },
      { text: "Under 20% could articulate it", points: 1 },
      { text: "I don't know / Very few", points: 0 }
    ]
  },
  {
    number: 18,
    category: "Strategic Positioning",
    question: "How do you view your business strategy for the next 3 years?",
    options: [
      { text: "Building AI-proof moat through community/relationships", points: 5 },
      { text: "Focusing on unique methodology/approach", points: 4 },
      { text: "Improving product and customer experience", points: 2 },
      { text: "Keeping up with market/technology changes", points: 1 },
      { text: "Uncertain / reactive to competition", points: 0 }
    ]
  },
  {
    number: 19,
    category: "Strategic Positioning",
    question: "Who is your primary competition?",
    options: [
      { text: "No real competition - we've created unique category", points: 5 },
      { text: "Few direct competitors due to unique positioning", points: 4 },
      { text: "Several competitors but we're differentiated", points: 3 },
      { text: "Many competitors, differentiation is challenging", points: 1 },
      { text: "Commoditized market, mainly compete on price", points: 0 }
    ]
  },
  {
    number: 20,
    category: "Strategic Positioning",
    question: "How sustainable is your competitive advantage over the next 5 years?",
    options: [
      { text: "Highly sustainable - built on relationships/community", points: 5 },
      { text: "Sustainable - based on unique approach/values", points: 4 },
      { text: "Moderately sustainable - requires constant innovation", points: 2 },
      { text: "Questionable - vulnerable to disruption", points: 1 },
      { text: "Unsustainable - AI/competitors will catch up", points: 0 }
    ]
  }
];

export const getScoreBand = (score: number): string => {
  if (score >= 80) return "fortress";
  if (score >= 60) return "defensible";
  if (score >= 40) return "vulnerable";
  if (score >= 20) return "critical";
  return "existential";
};

export const scoreBandInfo = {
  existential: {
    title: "EXISTENTIAL THREAT",
    range: "0-19",
    description: "Your business is in serious danger. You have essentially no defensible advantages against AI commoditization or competitive pressure.",
    color: "text-red-700"
  },
  critical: {
    title: "CRITICAL",
    range: "20-39",
    description: "Your business is highly vulnerable to AI disruption and competitive pressure. You're likely competing primarily on price or easily-replicable features.",
    color: "text-red-600"
  },
  vulnerable: {
    title: "VULNERABLE",
    range: "40-59",
    description: "Your business has concerning vulnerabilities. You're likely competing more on product/price than community/identity.",
    color: "text-orange-600"
  },
  defensible: {
    title: "DEFENSIBLE",
    range: "60-79",
    description: "You have good fundamentals and some defensible advantages. You're building community elements, but there's room to strengthen your moat.",
    color: "text-blue-600"
  },
  fortress: {
    title: "FORTRESS",
    range: "80-100",
    description: "Congratulations. You've built a genuinely defensible business. Your competitive advantages are rooted in community, relationships, and shared identity—the things AI cannot replicate.",
    color: "text-green-600"
  }
};
