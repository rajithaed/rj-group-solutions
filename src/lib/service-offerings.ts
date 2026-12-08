export type ServiceOffering = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  statement: string;
  areas: readonly string[];
  capabilities: readonly { title: string; description: string }[];
  outcomes: readonly string[];
  useCases: readonly string[];
};

export const serviceOfferings = [
  {
    slug: "it-consultancy",
    name: "IT consultancy",
    eyebrow: "Clarity before complexity",
    summary: "Make confident technology decisions with a clear, practical direction.",
    description:
      "Align technology with business priorities, understand your current systems, and shape an achievable roadmap for what comes next.",
    statement:
      "Technology should move the business forward—not create another layer of complexity. We turn ambition into an architecture and delivery plan your teams can act on.",
    areas: ["Technology strategy", "Architecture reviews", "Digital transformation"],
    capabilities: [
      { title: "Technology strategy", description: "Prioritised roadmaps that connect investment, systems, and business outcomes." },
      { title: "Architecture & reviews", description: "A clear view of your current landscape, risks, dependencies, and opportunities." },
      { title: "Digital transformation", description: "Practical modernisation plans that respect your people, operations, and existing technology." },
      { title: "Delivery assurance", description: "Independent technical guidance to keep complex initiatives focused and moving." },
    ],
    outcomes: ["A shared technology direction", "Prioritised investment decisions", "Reduced delivery and architecture risk"],
    useCases: ["Modernising legacy systems", "Planning a new digital platform", "Reviewing a complex technology estate"],
  },
  {
    slug: "product-development",
    name: "Product development",
    eyebrow: "From idea to useful product",
    summary: "Turn your next idea into a working digital product people want to use.",
    description:
      "Bring together product thinking, design, and engineering to create web and mobile products around real business and user needs.",
    statement:
      "We combine discovery, experience design, and engineering in one connected team—so the product you launch is useful, intuitive, and ready to evolve.",
    areas: ["Product discovery", "Web and mobile applications", "Software engineering"],
    capabilities: [
      { title: "Product discovery", description: "Validate the problem, map the user journey, and define the smallest valuable first release." },
      { title: "UX & UI design", description: "Accessible, intuitive experiences shaped around real tasks rather than assumptions." },
      { title: "Web & mobile engineering", description: "Responsive applications and platforms built with modern, maintainable technology." },
      { title: "Product evolution", description: "Iterate with new features, integrations, performance improvements, and technical care." },
    ],
    outcomes: ["A validated product direction", "A cohesive user experience", "A scalable foundation for future releases"],
    useCases: ["Launching a new digital product", "Building a customer portal", "Modernising an existing application"],
  },
  {
    slug: "cloud",
    name: "Cloud",
    eyebrow: "Foundations built to flex",
    summary: "Create a cloud foundation that is resilient, secure, and right for your business.",
    description:
      "Plan your move to the cloud and develop an approach to infrastructure, delivery, and operations that supports your ambitions.",
    statement:
      "Cloud is not just a destination. We design the architecture, delivery practices, and operating model that help your teams move faster with confidence.",
    areas: ["Cloud strategy", "Migration planning", "Infrastructure and operations"],
    capabilities: [
      { title: "Cloud strategy", description: "Choose the right platform and architecture around your workloads, team, and goals." },
      { title: "Migration & modernisation", description: "Move applications and data in manageable stages with a clear view of dependencies." },
      { title: "Cloud-native engineering", description: "Build scalable services, APIs, containers, and serverless solutions for modern workloads." },
      { title: "DevOps & optimisation", description: "Automate delivery, improve observability, and manage reliability, security, and cost." },
    ],
    outcomes: ["A safer migration path", "More resilient infrastructure", "Faster, more repeatable delivery"],
    useCases: ["Moving away from ageing infrastructure", "Scaling a growing platform", "Improving cloud cost and reliability"],
  },
  {
    slug: "data",
    name: "Data",
    eyebrow: "From scattered information to insight",
    summary: "Connect your data and make the information that matters useful every day.",
    description:
      "Develop dependable data foundations, bring fragmented information together, and support better decision-making across your organisation.",
    statement:
      "Good decisions need more than dashboards. We build the pipelines, platforms, and governance that make data trustworthy, accessible, and ready for what comes next.",
    areas: ["Data engineering", "Analytics", "Data strategy"],
    capabilities: [
      { title: "Data strategy", description: "Define the data, ownership, architecture, and priorities needed to support your goals." },
      { title: "Data engineering", description: "Build dependable pipelines that connect, transform, and prepare information from across your business." },
      { title: "Analytics & visualisation", description: "Create clear reporting and decision tools around the measures that matter." },
      { title: "Governance & quality", description: "Improve consistency, access, lineage, and confidence in the data your teams use." },
    ],
    outcomes: ["A more complete business picture", "Dependable, accessible data", "A stronger foundation for analytics and AI"],
    useCases: ["Unifying disconnected data sources", "Replacing manual reporting", "Preparing data for AI initiatives"],
  },
  {
    slug: "ai",
    name: "Artificial intelligence",
    eyebrow: "Useful AI, responsibly applied",
    summary: "Find the right role for AI and turn promising ideas into practical solutions.",
    description:
      "Explore valuable AI opportunities and develop solutions with a clear purpose, thoughtful integration, and responsible use in mind.",
    statement:
      "We focus on AI that solves a real problem—from intelligent workflows and copilots to AI-enabled products—with people, data, and governance designed in from the start.",
    areas: ["AI opportunity assessment", "Intelligent automation", "AI-enabled products"],
    capabilities: [
      { title: "AI opportunity discovery", description: "Identify and prioritise use cases by user value, feasibility, data readiness, and risk." },
      { title: "Copilots & intelligent workflows", description: "Design assistants and automations that help people find, create, decide, and complete work." },
      { title: "AI-enabled products", description: "Integrate language models, machine learning, search, and prediction into useful digital experiences." },
      { title: "Responsible implementation", description: "Build around human oversight, evaluation, privacy, security, and measurable performance." },
    ],
    outcomes: ["A focused AI roadmap", "Solutions grounded in real workflows", "Clearer controls around quality and risk"],
    useCases: ["Creating a knowledge assistant", "Automating repetitive knowledge work", "Adding intelligence to a digital product"],
  },
  {
    slug: "staff-augmentation",
    name: "Staff augmentation",
    eyebrow: "Expertise that fits your team",
    summary: "Add the right technology expertise and delivery capacity where you need it most.",
    description:
      "Extend your team with technology specialists matched to your project, your ways of working, and the outcomes you need to deliver.",
    statement:
      "Get the skills you need without losing momentum. Our specialists work alongside your team, share knowledge, and strengthen delivery from within.",
    areas: ["Specialist expertise", "Delivery capacity", "Team integration"],
    capabilities: [
      { title: "Software engineering", description: "Add front-end, back-end, mobile, and full-stack capability to your delivery team." },
      { title: "Cloud, data & AI expertise", description: "Bring in specialist knowledge for focused initiatives or critical stages of delivery." },
      { title: "Product & design support", description: "Strengthen discovery, user experience, and product decision-making alongside engineering." },
      { title: "Flexible team extension", description: "Shape the engagement around your priorities, timeline, and existing team structure." },
    ],
    outcomes: ["Additional capacity where it counts", "Faster access to specialist skills", "Knowledge shared with your internal team"],
    useCases: ["Filling a critical skills gap", "Accelerating an important release", "Adding specialist expertise to a project"],
  },
] as const satisfies readonly ServiceOffering[];

export type ServiceSlug = (typeof serviceOfferings)[number]["slug"];

export function getServiceOffering(slug: string) {
  return serviceOfferings.find((service) => service.slug === slug);
}
