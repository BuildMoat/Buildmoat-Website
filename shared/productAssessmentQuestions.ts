export interface ProductAssessmentQuestion {
  id: number;
  section: string;
  sectionNumber: number;
  question: string;
  options: {
    text: string;
    example?: string;
    points: number;
  }[];
}

export const productAssessmentQuestions: ProductAssessmentQuestion[] = [
  // SECTION 1: Feature Nature & Defensibility (Questions 1-5)
  {
    id: 1,
    section: "Feature Nature & Defensibility",
    sectionNumber: 1,
    question: "When you describe your product's core value proposition, you emphasize:",
    options: [
      {
        text: "Our feature set and technical capabilities",
        example: "We have the best analytics dashboard with 50+ chart types",
        points: 0
      },
      {
        text: "Our superior user experience and design",
        example: "We make complex data easy to understand with beautiful UX",
        points: 1
      },
      {
        text: "How our product enables collaboration within teams",
        example: "We help teams make data-driven decisions together",
        points: 2
      },
      {
        text: "The community and ecosystem our users have built",
        example: "We're where 50,000 data professionals learn from each other's analysis",
        points: 3
      }
    ]
  },
  {
    id: 2,
    section: "Feature Nature & Defensibility",
    sectionNumber: 1,
    question: "If a competitor launched with identical features tomorrow, your users would stay because:",
    options: [
      {
        text: "I'm not sure they would stay / We'd need to match with more features",
        points: 0
      },
      {
        text: "Our UX is better / We'd compete on price",
        points: 1
      },
      {
        text: "Switching costs and integrations make it difficult",
        points: 2
      },
      {
        text: "They'd lose access to the community, relationships, and reputation they've built",
        points: 3
      }
    ]
  },
  {
    id: 3,
    section: "Feature Nature & Defensibility",
    sectionNumber: 1,
    question: "Looking at your roadmap for the next quarter, what percentage of features create opportunities for users to help each other?",
    options: [
      {
        text: "0-25% - Most features are individual utilities",
        points: 0
      },
      {
        text: "26-50% - Some social/sharing features",
        points: 1
      },
      {
        text: "51-75% - Many features have community elements",
        points: 2
      },
      {
        text: "76-100% - Every feature considers how users connect",
        points: 3
      }
    ]
  },
  {
    id: 4,
    section: "Feature Nature & Defensibility",
    sectionNumber: 1,
    question: "How quickly could an AI-assisted developer team replicate your top 3 features?",
    options: [
      {
        text: "Less than 2 weeks - They're standard CRUD operations",
        points: 0
      },
      {
        text: "1-2 months - They require some technical complexity",
        points: 1
      },
      {
        text: "3-6 months - They require deep domain expertise",
        points: 2
      },
      {
        text: "Cannot replicate - The value is in the community network/data, not the features",
        points: 3
      }
    ]
  },
  {
    id: 5,
    section: "Feature Nature & Defensibility",
    sectionNumber: 1,
    question: "Your product's competitive advantage primarily comes from:",
    options: [
      {
        text: "Being first to market / moving fast",
        points: 0
      },
      {
        text: "Superior algorithms / technical implementation",
        points: 1
      },
      {
        text: "Proprietary data / integrations",
        points: 2
      },
      {
        text: "Network effects / community-generated value",
        points: 3
      }
    ]
  },

  // SECTION 2: User Relationships & Community (Questions 6-10)
  {
    id: 6,
    section: "User Relationships & Community",
    sectionNumber: 2,
    question: "What percentage of your active users could name another user in your product?",
    options: [
      {
        text: "0-10% - Users work in isolation",
        points: 0
      },
      {
        text: "11-30% - Some users collaborate within teams",
        points: 1
      },
      {
        text: "31-60% - Many users know others from their organization",
        points: 2
      },
      {
        text: "61-100% - Users actively connect across organizations",
        points: 3
      }
    ]
  },
  {
    id: 7,
    section: "User Relationships & Community",
    sectionNumber: 2,
    question: "How do users gain status/recognition in your product?",
    options: [
      {
        text: "They don't - no status system exists",
        points: 0
      },
      {
        text: "Through badges/points we award for activity",
        points: 1
      },
      {
        text: "Through metrics we display (usage stats, achievements)",
        points: 2
      },
      {
        text: "Through peer recognition - other users see their contributions/expertise",
        points: 3
      }
    ]
  },
  {
    id: 8,
    section: "User Relationships & Community",
    sectionNumber: 2,
    question: "When users have a question or problem, their first action is:",
    options: [
      {
        text: "Contact our support team",
        points: 0
      },
      {
        text: "Search our help documentation",
        points: 1
      },
      {
        text: "Ask their internal team/colleagues",
        points: 2
      },
      {
        text: "Ask the user community within the product",
        points: 3
      }
    ]
  },
  {
    id: 9,
    section: "User Relationships & Community",
    sectionNumber: 2,
    question: "Your user-generated content (templates, guides, contributions) accounts for:",
    options: [
      {
        text: "0% - We don't have user-generated content",
        points: 0
      },
      {
        text: "1-20% of value - It's nice to have",
        points: 1
      },
      {
        text: "21-50% of value - It's an important complement",
        points: 2
      },
      {
        text: "51-100% of value - It's the core of what makes us valuable",
        points: 3
      }
    ]
  },
  {
    id: 10,
    section: "User Relationships & Community",
    sectionNumber: 2,
    question: "How many of your users have publicly advocated for your product (social media, reviews, referrals)?",
    options: [
      {
        text: "Less than 5%",
        points: 0
      },
      {
        text: "5-15%",
        points: 1
      },
      {
        text: "16-30%",
        points: 2
      },
      {
        text: "More than 30%",
        points: 3
      }
    ]
  },

  // SECTION 3: Network Effects & Organic Growth (Questions 11-15)
  {
    id: 11,
    section: "Network Effects & Organic Growth",
    sectionNumber: 3,
    question: "As your user base grows, the value for each individual user:",
    options: [
      {
        text: "Stays the same - value is in the features",
        points: 0
      },
      {
        text: "Slightly increases - more data/benchmarks",
        points: 1
      },
      {
        text: "Significantly increases - more collaboration opportunities",
        points: 2
      },
      {
        text: "Exponentially increases - every new user creates value for others",
        points: 3
      }
    ]
  },
  {
    id: 12,
    section: "Network Effects & Organic Growth",
    sectionNumber: 3,
    question: "Your organic growth (not paid acquisition) primarily comes from:",
    options: [
      {
        text: "SEO / Content marketing",
        points: 0
      },
      {
        text: "Free trials / Self-service signups",
        points: 1
      },
      {
        text: "Word of mouth from satisfied users",
        points: 2
      },
      {
        text: "Users actively recruiting peers to join them",
        points: 3
      }
    ]
  },
  {
    id: 13,
    section: "Network Effects & Organic Growth",
    sectionNumber: 3,
    question: "When a new user joins, how do they discover value?",
    options: [
      {
        text: "Self-serve onboarding / tutorials we created",
        points: 0
      },
      {
        text: "Customer success team guides them",
        points: 1
      },
      {
        text: "Existing users from their company onboard them",
        points: 2
      },
      {
        text: "The community welcomes and mentors them",
        points: 3
      }
    ]
  },
  {
    id: 14,
    section: "Network Effects & Organic Growth",
    sectionNumber: 3,
    question: "Can individual users succeed with your product without collaborating with others?",
    options: [
      {
        text: "Yes, completely - it's designed for solo use",
        points: 0
      },
      {
        text: "Yes, but collaboration features exist if wanted",
        points: 1
      },
      {
        text: "Somewhat - collaboration significantly enhances value",
        points: 2
      },
      {
        text: "No - the product requires or strongly incentivizes collaboration",
        points: 3
      }
    ]
  },
  {
    id: 15,
    section: "Network Effects & Organic Growth",
    sectionNumber: 3,
    question: "Your viral coefficient (how many new users each user brings in) is:",
    options: [
      {
        text: "Less than 0.5 - We pay for almost all acquisition",
        points: 0
      },
      {
        text: "0.5-1.0 - Some users refer others",
        points: 1
      },
      {
        text: "1.0-2.0 - Solid word of mouth",
        points: 2
      },
      {
        text: "Greater than 2.0 - Users actively recruit others",
        points: 3
      }
    ]
  },

  // SECTION 4: Strategic Positioning & Identity (Questions 16-20)
  {
    id: 16,
    section: "Strategic Positioning & Identity",
    sectionNumber: 4,
    question: "Your users primarily identify as:",
    options: [
      {
        text: "\"Users of [Product Name]\" - transactional relationship",
        points: 0
      },
      {
        text: "\"Customers who use [Product Name] for work\"",
        points: 1
      },
      {
        text: "\"[Role] who relies on [Product Name]\"",
        points: 2
      },
      {
        text: "\"Part of the [Product Name] community\" - tribal identity",
        points: 3
      }
    ]
  },
  {
    id: 17,
    section: "Strategic Positioning & Identity",
    sectionNumber: 4,
    question: "How much of your product roadmap is driven by competitor features vs. community needs?",
    options: [
      {
        text: "75-100% competitor-driven - \"feature parity\" focus",
        points: 0
      },
      {
        text: "50-74% competitor-driven - watching the market",
        points: 1
      },
      {
        text: "25-49% competitor-driven - balanced approach",
        points: 2
      },
      {
        text: "0-24% competitor-driven - community needs drive everything",
        points: 3
      }
    ]
  },
  {
    id: 18,
    section: "Strategic Positioning & Identity",
    sectionNumber: 4,
    question: "Your pricing power is based on:",
    options: [
      {
        text: "Market rates - we price similar to competitors",
        points: 0
      },
      {
        text: "Feature comparison - more features = higher price",
        points: 1
      },
      {
        text: "ROI metrics - we can prove business value",
        points: 2
      },
      {
        text: "Community access - users pay for belonging and peer connections",
        points: 3
      }
    ]
  },
  {
    id: 19,
    section: "Strategic Positioning & Identity",
    sectionNumber: 4,
    question: "When you lose a customer to churn, the primary reason is:",
    options: [
      {
        text: "Price / found cheaper alternative",
        points: 0
      },
      {
        text: "Missing features / competitor had better functionality",
        points: 1
      },
      {
        text: "Poor experience / product wasn't solving the problem",
        points: 2
      },
      {
        text: "We rarely churn - when we do, it's company-wide decisions",
        points: 3
      }
    ]
  },
  {
    id: 20,
    section: "Strategic Positioning & Identity",
    sectionNumber: 4,
    question: "Five years from now, if AI can replicate all your features for free, you will:",
    options: [
      {
        text: "Likely lose most customers - our value is features",
        points: 0
      },
      {
        text: "Face significant challenges - would need to pivot",
        points: 1
      },
      {
        text: "Maintain some customers - we have switching costs",
        points: 2
      },
      {
        text: "Retain most customers - they're here for the community, not features",
        points: 3
      }
    ]
  }
];

export interface ProductScoreBand {
  name: string;
  minScore: number;
  maxScore: number;
  status: string;
  emoji: string;
  color: string;
}

export const productScoreBands: ProductScoreBand[] = [
  {
    name: "Critical Risk",
    minScore: 0,
    maxScore: 15,
    status: "Building toward commodity",
    emoji: "🔴",
    color: "destructive"
  },
  {
    name: "High Risk",
    minScore: 16,
    maxScore: 30,
    status: "Some community elements, but feature-dependency is dominant",
    emoji: "🟠",
    color: "warning"
  },
  {
    name: "Moderate Risk",
    minScore: 31,
    maxScore: 45,
    status: "Community infrastructure exists but needs strengthening",
    emoji: "🟡",
    color: "moderate"
  },
  {
    name: "Low Risk",
    minScore: 46,
    maxScore: 60,
    status: "Community-powered, defensible moat",
    emoji: "🟢",
    color: "success"
  }
];

export function getProductScoreBand(score: number): ProductScoreBand {
  return productScoreBands.find(band => score >= band.minScore && score <= band.maxScore) || productScoreBands[0];
}
