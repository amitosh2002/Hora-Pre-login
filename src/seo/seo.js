// Central SEO config: one entry per real route. Keep in sync with public/sitemap.xml.
export const SITE_URL = 'https://hora.team';
export const SITE_NAME = 'Hora';
export const SOCIAL_IMAGE = 'https://res.cloudinary.com/dwo8ge51h/image/upload/v1785561812/Hora-logo-template_icl86k.png';

export const ROUTE_SEO = {
  '/': {
    title: 'Hora | Agile Project Management for Dev Teams',
    description:
      'Hora turns your commits, PRs and deploys into a living sprint board. GitHub-native sprint planning, DORA metrics and Friday AI ticket routing for engineering teams.',
  },
  '/overview': {
    title: 'Platform Overview: Plan, Measure, Communicate | Hora',
    description:
      'Four tools that share one source of truth: sprint boards, DORA metrics with Hora Matrix, team chat and multi-tenant governance, all driven by your repos.',
  },
  '/friday': {
    title: 'Friday AI: The Engineering PM That Explains Itself | Hora',
    description:
      'Friday combines a deterministic 6-factor assignment engine with AI-written summaries. Transparent scoring, policy gates and no force-assigned overloaded developers.',
  },
  '/github-services': {
    title: 'GitHub Integration for DORA Metrics & Sprints | Hora',
    description:
      'Connect a GitHub org once. Every push, PR, branch and deploy becomes data Hora Matrix measures in real time, including self-hosted GitHub Actions runners.',
  },
  '/about': {
    title: 'About Hora: Project Management Built for Developers',
    description:
      'Hora started from a frustration with sprint boards that know nothing about code. Learn how we build project management the way developers actually work.',
  },
  '/careers': {
    title: 'Careers at Hora: Build the Tools You Would Use',
    description:
      'Join a small, engineering-heavy team building a platform that developers and managers actually respect. See how we work at Hora.',
  },
  '/terms-and-policy': {
    title: 'Privacy Policy & Data Practices | Hora',
    description:
      'How Hora collects, uses and protects your data, including GitHub integration data, AI safety and data minimisation, permissions, retention and your controls.',
  },
};

export const NOT_FOUND_SEO = {
  title: 'Page not found | Hora',
  description: 'The page you are looking for does not exist.',
  noindex: true,
};
