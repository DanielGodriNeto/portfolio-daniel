export interface BadgeItem {
  id: string;
  issuer: string;
  course: string;
  image: string;
  verifyUrl: string;
}

export const VERIFIED_BADGES: BadgeItem[] = [
  {
    id: "aws-cp",
    issuer: "AWS",
    course: "Cloud Practitioner Essentials",
    image: "/badges/aws-cloud-practitioner-essentials.png",
    verifyUrl: "https://github.com/DanielGodriNeto/certificates",
  },
  {
    id: "claude-ai",
    issuer: "Anthropic",
    course: "AI Fluency: Framework & Foundations",
    image: "/badges/claude-academy-ai-fluency.png",
    verifyUrl: "https://academy.claude.com/verify/797c190354d46b497912b2461029f67a",
  },
  {
    id: "databricks-genai",
    issuer: "Databricks",
    course: "Generative AI Fundamentals",
    image: "/badges/databricks-generative-ai-fundamentals.png",
    verifyUrl: "https://credentials.databricks.com/d4adbb5c-42c1-496a-992a-0aa36e491db3",
  },
  {
    id: "google-ai",
    issuer: "Google",
    course: "AI Professional Certificate",
    image: "/badges/google-ai-professional-certificate.png",
    verifyUrl: "https://coursera.org/verify/professional-cert/0OJAM6LTNZGI",
  },
  {
    id: "ef-c2",
    issuer: "EF SET",
    course: "English C2 Proficient",
    image: "/badges/ef-set-english-c2.png",
    verifyUrl: "https://cert.efset.org/Fj5Ahr",
  },
  {
    id: "hr-rest",
    issuer: "HackerRank",
    course: "REST API (Intermediate)",
    image: "/badges/hackerrank-rest-api-intermediate.png",
    verifyUrl: "https://www.hackerrank.com/certificates/3d53ee0041dd",
  },
  {
    id: "hr-sql",
    issuer: "HackerRank",
    course: "SQL (Basic)",
    image: "/badges/hackerrank-sql-basic.png",
    verifyUrl: "https://www.hackerrank.com/certificates/fd42fbe736e7",
  },
  {
    id: "tau-pw",
    issuer: "TAU",
    course: "Introduction to Playwright",
    image: "/badges/tau-introduction-to-playwright.png",
    verifyUrl: "https://github.com/DanielGodriNeto/TAU-Introduction-to-Playwright",
  },
];
