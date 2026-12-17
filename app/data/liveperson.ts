import type { Thumbnail } from "~/components/case-study/Thumbnails.vue";

// LivePerson risk assessment copy from Figma; figures as the report writes them
const images = "/images/liveperson";

// The report's cover page, for the page cover
export const reportCover = `${images}/report-cover.webp`;

export const links = {
  company: "https://www.liveperson.com/",
  report: "/liveperson-risk-assessment.pdf",
};

export const contents: ContentsSection[] = [
  { id: "context", label: "Context" },
  { id: "approach", label: "Approach" },
  { id: "risks", label: "Risks" },
  { id: "findings", label: "Findings" },
  { id: "recommendations", label: "Recommendations" },
  { id: "takeaways", label: "Takeaways" },
];

export const approach: CaseStudyPoint[] = [
  {
    title: "What’s at risk",
    description:
      "The AI platform and its code, customer conversation data, the AWS cloud, internal IT and security tools, and outside vendors.",
  },
  {
    title: "Who attacks, and how",
    description:
      "Cybercriminals, ransomware groups, nation-state hackers and insiders, through phishing, stolen API access, DDoS and cloud setup mistakes.",
  },
];

// Numbered in this order on the heat map, the cards and the chart
export const risks: CaseStudyRisk[] = [
  {
    title: "Theft of its AI platform and code",
    description:
      "Attackers steal or damage the code behind LivePerson’s AI, through targeted phishing, ransomware or an insider.",
    likelihood: "Medium",
    impact: "Extreme",
    loss: {
      today: { amount: 1_596_167, label: "$1.6M" },
      withFix: { amount: 579_646, label: "$579K" },
    },
  },
  {
    title: "Customer conversation data exposed",
    description:
      "Phishing emails steal employee logins, which attackers use to download customer chats and personal details through the Data APIs.",
    likelihood: "High",
    impact: "Extreme",
    mostSerious: true,
    loss: {
      today: { amount: 1_331_240, label: "$1.3M" },
      withFix: { amount: 534_455, label: "$534K" },
    },
  },
  {
    title: "Cloud outage",
    description:
      "A DDoS attack, a cloud setup mistake or a provider outage takes the platform offline, along with the chat support businesses rely on.",
    likelihood: "High",
    impact: "High",
    loss: {
      today: { amount: 812_019, label: "$812K" },
      withFix: { amount: 265_313, label: "$265K" },
    },
  },
];

// Customer data charts from the report, shown whole: before on the left, after on the right
const chart = {
  whole: true,
  wide: true,
  roomy: true,
  aspect: "aspect-392/216 md:aspect-296/170",
};
export const charts: Thumbnail[] = [
  {
    ...chart,
    src: `${images}/loss-curve-before.webp`,
    name: "Customer data: Loss curve, before",
    alt: "Loss exceedance curve for the customer data risk before the fix",
  },
  {
    ...chart,
    src: `${images}/loss-curve-after.webp`,
    name: "Customer data: Loss curve, after",
    alt: "Loss exceedance curve for the customer data risk with phishing-resistant logins",
  },
  {
    ...chart,
    src: `${images}/fair-model-before.webp`,
    name: "Customer data: FAIR model, before",
    alt: "The FAIR model for the customer data risk before the fix, from threat event frequency to the expected loss",
  },
  {
    ...chart,
    src: `${images}/fair-model-after.webp`,
    name: "Customer data: FAIR model, after",
    alt: "The FAIR model for the customer data risk with phishing-resistant logins, with a lower expected loss",
  },
];

export const recommendations: CaseStudyPoint[] = [
  {
    title: "1. Phishing-resistant logins (critical)",
    description:
      "Require security keys or passkeys (FIDO2) for everyone with Data API access, plus regular phishing training. Protects customer data. About $60K–80K a year.",
  },
  {
    title: "2. Endpoint protection for developers",
    description:
      "Add EDR to all developer machines, limit who can access the source code, block unauthorized changes and log every access. Protects the platform. About $50K–75K a year.",
  },
  {
    title: "3. Cloud monitoring and DDoS protection",
    description:
      "Catch cloud setup mistakes early (CSPM) and add AWS Shield Advanced. Keeps the platform online. About $55K–80K a year.",
  },
  {
    title: "4. Cyber insurance for what’s left",
    description:
      "Even with the fixes, a bad year could still cost up to about $3.4M. Insurance with at least $5M of coverage runs about $15K–50K a year.",
  },
];

export const takeaways: CaseStudyPoint[] = [
  {
    title: "Be clear about how sure you are",
    description:
      "With public information only, I rated my confidence as medium. How often an attack happens was easier to estimate than what it costs.",
  },
  {
    title: "Severity isn’t the whole story",
    description:
      "Customer data was the most serious risk, but platform theft had the highest yearly loss. Seeing both side by side made the priorities clearer.",
  },
];
