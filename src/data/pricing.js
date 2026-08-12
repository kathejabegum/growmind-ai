// data/pricing.js
// Pricing plan details for the Pricing section.

const pricingPlans = [
  {
    id: 1,
    name: "Sprout",
    price: "0",
    period: "forever",
    description: "For hobbyists getting started with their first few plants.",
    features: [
      "Up to 3 plants",
      "Basic AI health scans",
      "Weekly watering reminders",
      "Community access",
    ],
    highlighted: false,
    buttonLabel: "Start for free",
  },
  {
    id: 2,
    name: "Bloom",
    price: "12",
    period: "per month",
    description: "For serious growers who want full AI-powered care.",
    features: [
      "Up to 30 plants",
      "Advanced disease detection",
      "Custom watering & feeding plans",
      "Weather-aware alerts",
      "Growth analytics dashboard",
    ],
    highlighted: true,
    buttonLabel: "Start free trial",
  },
  {
    id: 3,
    name: "Harvest",
    price: "39",
    period: "per month",
    description: "For nurseries, farms, and gardening businesses.",
    features: [
      "Unlimited plants",
      "Team member access",
      "Bulk scanning tools",
      "Priority support",
      "API access for integrations",
    ],
    highlighted: false,
    buttonLabel: "Talk to sales",
  },
];

export default pricingPlans;
