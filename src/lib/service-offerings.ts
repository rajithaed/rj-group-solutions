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

export const coreServicesDescription =
  "Explore AI and data engineering, product design and development, cloud platform engineering and DevSecOps, and staff augmentation from R & J Group.";

export const serviceOfferings = [
  {
    slug: "ai",
    name: "AI and Data engineering",
    eyebrow: "From dependable data to useful AI",
    summary: "Build trusted data platforms and turn them into practical AI products and workflows.",
    description:
      "We design data platforms, build AI applications, and integrate them into the tools and processes your teams use every day.",
    statement:
      "We connect data engineering with AI development so your models and applications have dependable information to work with and clear measures of quality.",
    areas: ["AI development", "Data pipelines and platforms", "Analytics and governance"],
    capabilities: [
      {
        title: "Data engineering",
        description:
          "Build reliable pipelines to ingest, transform, and serve data from across your business.",
      },
      {
        title: "Data platforms & analytics",
        description:
          "Create governed data models, reporting, and analytics teams can use with confidence.",
      },
      {
        title: "AI product development",
        description:
          "Build and integrate AI assistants, intelligent search, workflow automation, and machine learning features.",
      },
      {
        title: "Evaluation & responsible AI",
        description:
          "Define how to test, monitor, and improve AI quality, with privacy, security, and human oversight built in.",
      },
    ],
    outcomes: [
      "Trusted data ready for analytics and AI",
      "AI applications grounded in real business workflows",
      "Measurable model quality and clear operational controls",
    ],
    useCases: [
      "Unifying fragmented data sources",
      "Building an internal knowledge assistant",
      "Adding AI to an existing product",
    ],
  },
  {
    slug: "product-development",
    name: "Product design and development",
    eyebrow: "From idea to useful product",
    summary: "Turn your next idea into a working digital product people want to use.",
    description:
      "Bring together product thinking, design, and engineering to create web and mobile products around real business and user needs.",
    statement:
      "We combine discovery, experience design, and engineering in one connected team—so the product you launch is useful, intuitive, and ready to evolve.",
    areas: ["Product discovery", "Web and mobile applications", "Software engineering"],
    capabilities: [
      {
        title: "Product discovery",
        description:
          "Validate the problem, map the user journey, and define the smallest valuable first release.",
      },
      {
        title: "UX & UI design",
        description:
          "Accessible, intuitive experiences shaped around real tasks rather than assumptions.",
      },
      {
        title: "Web & mobile engineering",
        description:
          "Responsive applications and platforms built with modern, maintainable technology.",
      },
      {
        title: "Product evolution",
        description:
          "Iterate with new features, integrations, performance improvements, and technical care.",
      },
    ],
    outcomes: [
      "A validated product direction",
      "A cohesive user experience",
      "A scalable foundation for future releases",
    ],
    useCases: [
      "Launching a new digital product",
      "Building a customer portal",
      "Modernising an existing application",
    ],
  },
  {
    slug: "cloud",
    name: "Cloud platform engineering and DevSecOps",
    eyebrow: "Foundations built to flex",
    summary: "Build reliable cloud platforms and integrate security into software delivery.",
    description:
      "Design, migrate, and run cloud platforms with automated delivery, built-in security, and clear visibility into reliability and cost.",
    statement:
      "We build secure cloud foundations and give engineering teams repeatable ways to deploy, monitor, and operate their services.",
    areas: ["Cloud platform engineering", "Migration and modernisation", "DevSecOps"],
    capabilities: [
      {
        title: "Cloud strategy",
        description:
          "Choose the right platform and architecture around your workloads, team, and goals.",
      },
      {
        title: "Migration & modernisation",
        description:
          "Move applications and data in manageable stages with a clear view of dependencies.",
      },
      {
        title: "Platform engineering",
        description:
          "Create repeatable environments and deployment patterns using infrastructure as code, containers, or serverless services.",
      },
      {
        title: "DevSecOps & reliability",
        description:
          "Build security checks into CI/CD and improve observability, incident response, and cloud cost management.",
      },
    ],
    outcomes: [
      "A safer migration path",
      "More resilient infrastructure",
      "Faster, more repeatable delivery",
    ],
    useCases: [
      "Moving away from ageing infrastructure",
      "Scaling a growing platform",
      "Improving cloud cost and reliability",
    ],
  },
  {
    slug: "staff-augmentation",
    name: "Staff augmentation",
    eyebrow: "Expertise that fits your team",
    summary: "Bring senior engineers into your team quickly, with support throughout delivery.",
    description:
      "Extend your team with technology specialists matched to your project, your ways of working, and the outcomes you need to deliver.",
    statement:
      "Our engineers work alongside your team, share knowledge, and take shared responsibility for delivery. We stay involved after the contracts are signed.",
    areas: ["Specialist expertise", "Delivery capacity", "Team integration"],
    capabilities: [
      {
        title: "Software engineering",
        description:
          "Add front-end, back-end, mobile, and full-stack capability to your delivery team.",
      },
      {
        title: "Cloud, data & AI expertise",
        description:
          "Bring in specialist knowledge for focused initiatives or critical stages of delivery.",
      },
      {
        title: "Product & design support",
        description:
          "Strengthen discovery, user experience, and product decision-making alongside engineering.",
      },
      {
        title: "Flexible team extension",
        description:
          "Shape the engagement around your priorities, timeline, and existing team structure.",
      },
    ],
    outcomes: [
      "Additional capacity where it counts",
      "Faster access to specialist skills",
      "Knowledge shared with your internal team",
    ],
    useCases: [
      "Filling a critical skills gap",
      "Accelerating an important release",
      "Adding specialist expertise to a project",
    ],
  },
] as const satisfies readonly ServiceOffering[];

export type ServiceSlug = (typeof serviceOfferings)[number]["slug"];

export function getServiceOffering(slug: string) {
  return serviceOfferings.find((service) => service.slug === slug);
}
