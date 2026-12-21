// Single source of truth for content that appears in more than one place.
// Change it here and every page that uses it updates.

const tagline =
  "An investment advisory company that delivers complementary and personalized, solutions to individuals and corporate organizations.";

export const company = {
  legalName: "REKIT Financial Advisors Limited",
  url: "https://www.rekitonline.com",
  tagline,
  about:
    "REKIT Financial Advisors Limited (“REKIT”) is an investment advisory solutions company set up to deliver comprehensive and personalized financial consulting to our clients.",
  experience: "Our employees have a combined industry experience of 100+ years.",
};

export const contact = {
  address:
    "DreamPlace by Prindex, Kehinde Durosinmi-Etti Street, Lekki Phase 1, Lagos.",
  phones: ["09100190161", "08147684564"],
  email: "info@rekitadvisory.com",
  careersEmail: "careers@rekitadvisory.com",
  bannerText: "One step closer to achieving your investment goals",
};

// "Next step" banners: <NextStep {...cta.nextStep} height="406px" />
export const cta = {
  nextStep: {
    title: "Take the next step toward your personal and professional goals",
    btnText: "create a plan",
  },
  talkToTeam: {
    title: "Talk to our team",
    btnText: "create a plan",
  },
};

// Write-ups for plans that are described on more than one page
export const plans = {
  home: {
    title: "Home Purchase Plan",
    desc: "The best time to invest in real estate is now. Own your ideal home with REKIT's home purchase plan which lets you spread out payment in interest-free instalments.",
  },
};

// Questions shared by the plan calculators
export const calculator = {
  contributeToday: "How much can you contribute today ?",
  contributeSubsequently:
    "How much would you be able to contribute subsequently ?",
  contributeFrequency: "How frequently would you like to contribute ?",
  expectedReturn: "What is your Expected Rate of Return p.a %",
  totalValue: "Total value of your wealth would be",
};

// Browser titles, search descriptions and social previews: <Seo page="aboutUs" />
// A page only needs `name`; `title` and `description` override the defaults.
const blogDescription =
  "Our Blog. This is the landing page where insightful posts are shared about money habits and investment opportunities from our in-house professionals.";

export const seo = {
  siteName: "Rekit",
  siteTitle: "Rekit Financial Advisors Limited",
  keywords: "Investment, Finance, Advice",
  image: "/rekit.png",
  favicon: "/favicon.ico",
  pages: {
    home: {
      title: "Rekit Financial Advisors Limited",
      description: `Rekit Financial Advisors ${tagline}`,
    },
    aboutUs: { name: "About Us" },
    blog: { name: "REKIT Blog", description: blogDescription },
    blogPost: { name: "BlogPosts" },
    comingSoon: {
      name: "Coming Soon",
      description: "Coming Soon Page - Portal to WebApp",
    },
    contactUs: { name: "Contact Us" },
    createAPlan: { name: "Create a Plan" },
    glossary: { name: "Glossary" },
    goalBasedInvesting: { name: "Goal Based Investment" },
    investmentSolutions: { name: "Investment Solutions" },
    legalDisclaimer: { name: "Legal Disclaimer" },
    ourBoard: { name: "Our Board" },
    ourEdge: { name: "Our Edge" },
    ourManagementTeam: { name: "Our Management Team" },
    privacyPolicy: { name: "Privacy Policy" },
    termsOfService: { name: "Terms of Service" },
    wealthPlanning: { name: "Wealth Planning" },
  },
};
