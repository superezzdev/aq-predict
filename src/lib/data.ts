import { Project, Skill, SocialLink, NavItem } from "@/types";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "Full-stack store with Next.js, Stripe, and Prisma",
    image: "/projects/ecommerce.jpg",
    tags: ["Next.js", "TypeScript", "Stripe", "Prisma"],
    demoUrl: "https://demo.com",
    githubUrl: "https://github.com/yourusername/project",
  },
  // Add more projects...
];

export const skills: Skill[] = [
  { name: "React", icon: "Code2", level: 90, category: "frontend" },
  { name: "TypeScript", icon: "FileCode", level: 85, category: "frontend" },
  // Add more skills...
];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/yourusername", icon: "Github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/yourusername", icon: "Linkedin" },
  { name: "YouTube", url: "https://youtube.com/@yourchannel", icon: "Youtube" },
];