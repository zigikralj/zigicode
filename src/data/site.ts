import type { ImageMetadata } from 'astro';
import ekosFullLogo from '../assets/collaborators/logo_ekos_group.svg';

export interface NavLink {
  label: string;
  href: string;
  isCta?: boolean;
  mobileLabel?: string;
}

export interface Pillar {
  icon: string;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  tags: string[];
  accent: 'neon' | 'mint' | 'emerald' | 'teal';
}

export interface ContactChannel {
  icon: string;
  label: string;
  displayValue: string;
  href: string;
  external?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  external: boolean;
}

export interface Partner {
  name: string;
  url: string;
  logo?: ImageMetadata;
}

export const siteMeta = {
  brand: 'Zigi Code',
  author: 'Nemanja Stanojevic',
  title: 'Zigi Code | Elite Software Engineering Agency',
  description:
    'Zigi Code is a solo software engineering consultancy by Nemanja Stanojevic, specializing in high-performance web applications, robust backends, and cloud solutions.',
  email: 'nemanja.stanojevic.kv@gmail.com',
} as const;

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Contact', href: '#contact', isCta: true, mobileLabel: 'Get in Touch' },
];

export const aboutPillars: Pillar[] = [
  {
    icon: '⚡',
    title: 'Performance First',
    description: 'Optimizing metrics for perfect Web Vitals scores and rapid loads.',
  },
  {
    icon: '🛡️',
    title: 'Secure by Design',
    description: 'Ensuring end-to-end data integrity, secure APIs, and robust auth.',
  },
];

export const aboutStats: StatItem[] = [
  { value: '10+', label: 'Years of Experience' },
  { value: '50+', label: 'Systems Shipped' },
  { value: '100%', label: 'Direct Communication' },
  { value: '99.9%', label: 'Availability Target' },
];

export const services: ServiceItem[] = [
  {
    icon: '🖥️',
    title: 'Full-Stack Web Dev',
    description:
      'Crafting modern, lightning-fast web applications. Utilizing framework choices like Astro and Next.js combined with robust state management to score perfect Core Web Vitals.',
    tags: ['Astro', 'Next.js', 'TypeScript', 'CSS Grid'],
    accent: 'neon',
  },
  {
    icon: '⚙️',
    title: 'Backend & API Systems',
    description:
      'Designing scalable, type-safe API endpoints and microservices architectures. Experts in transactional safety, relational database optimization, caching, and robust authentication layers.',
    tags: ['Node.js', 'Go', 'PostgreSQL', 'Redis'],
    accent: 'mint',
  },
  {
    icon: '☁️',
    title: 'Cloud & Devops',
    description:
      'Automating continuous integration and continuous deployment pipelines (CI/CD). Configuring secure, scalable, and immutable infrastructure as code (IaC) on AWS or GCP.',
    tags: ['Docker', 'AWS', 'GitHub Actions', 'Terraform'],
    accent: 'emerald',
  },
  {
    icon: '📱',
    title: 'Mobile Engineering',
    description:
      'Developing native iOS applications using Swift and SwiftUI, delivering pixel-perfect, highly responsive interfaces that match system aesthetics and integrate hardware seamlessly.',
    tags: ['Swift', 'SwiftUI', 'Native iOS', 'Combine'],
    accent: 'teal',
  },
];

export const partners: Partner[] = [
  {
    name: 'EKOS GREEN GROUP',
    url: 'https://ekosgroup.rs/',
    logo: ekosFullLogo,
  },
];

export const contactChannels: ContactChannel[] = [
  {
    icon: '✉️',
    label: 'Email',
    displayValue: 'nemanja.stanojevic.kv@gmail.com',
    href: 'mailto:nemanja.stanojevic.kv@gmail.com',
  },
  // {
  //   // TODO: replace placeholder phone number
  //   icon: '📞',
  //   label: 'Phone',
  //   displayValue: '+381 (60) 000-0000',
  //   href: 'tel:+381600000000',
  // },
  {
    icon: '🔗',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/nemanjastanojevic',
    href: 'https://linkedin.com/in/nemanjastanojevic',
    external: true,
  },
  {
    icon: '🐙',
    label: 'GitHub',
    displayValue: 'github.com/zigikralj',
    href: 'https://github.com/zigikralj',
    external: true,
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/nemanjastanojevic',
    external: true,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/zigikralj',
    external: true,
  },
  {
    label: 'Contact',
    href: '#contact',
    external: false,
  },
];
