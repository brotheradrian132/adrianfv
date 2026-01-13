
import { Service, Project, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
];

export const SERVICES: Service[] = [
  {
    id: 'excavation',
    title: 'Excavation & Earthworks',
    description: 'Precision site preparation, trenching, and land clearing. We lay the groundwork for success with modern machinery.',
    icon: 'landscape',
    colorClass: 'text-blue-600',
    bgClass: 'bg-blue-50',
  },
  {
    id: 'custom-homes',
    title: 'Custom Home Builds',
    description: 'Turn your dream home into reality. We manage the entire build process from concept to handover with meticulous detail.',
    icon: 'home',
    colorClass: 'text-primary',
    bgClass: 'bg-orange-50',
  },
  {
    id: 'decks',
    title: 'Decks & Renovations',
    description: 'Expand your living space with beautiful outdoor decks, pergolas, and high-end bathroom renovations.',
    icon: 'deck',
    colorClass: 'text-blue-600',
    bgClass: 'bg-blue-50',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'alfresco',
    title: 'Alfresco Extension & Decking',
    category: 'Outdoor Living',
    description: 'A seamless blend of indoor and outdoor living featuring rich timber decking and integrated lighting.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGCG5UabwwrTx6HF_I0UhBQ5IlkckMSCCglX1XydnwD2ze71OJM-FJx4aPLwTop9d31LouKvt_eLHT0K7fQeeI3bJNr6SYF5x4xc25iz_Oca4NfBXFVOI44LNE51M05GjFszp_tVngNRRThRJ9i517d_Ravl0heZNjeXhiRh_iVtEZPToG1spQAf6akG5YNo7HTKuUlUAo4VWHvBDKFzAKn9AH96uUfmhDlgQ3m4pPJcgUHyIblyvGIQGxG84W-MVfX07vOUa5hwE',
    span: 'lg:col-span-8 md:row-span-2',
  },
  {
    id: 'poolside',
    title: 'Poolside Timber Decking',
    category: 'Landscaping',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB64xK9KHKPx1xTjzg3zIfGi8v3vgBb9cS-ZHv5l9d0Ft5FvmNAKZYK2e6N5c6WNjtTTVNuYIXPmXyI6yWnIMeImJW11GTh0xbbV_5l8bVrPIaG9eTWwFaSt2-S1M4mGgXFaS53qkGR6Vc0dKgR94n45wJsUBMTM1jJWX5mDz3sC6cNbjns_qVMKNiQjmmw0lDSY8Dy2Qh75uBMYFrMItkVUCutma1vEkR4qJ3fXy2AGG1_W0a4CpfgFaUTj0sbtBiR9IB2JMxzPJY',
    span: 'lg:col-span-4',
  },
  {
    id: 'bathroom',
    title: 'Modern Ensuite Renovation',
    category: 'Renovation',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm6cLP6YZlZFb43e4K3FNVpzjX2WAv1XoBnEmZ0RqwZY9aftxN56NxVk04K3Am_uCkBCJmkGLtOMBzxBABEjODYZjkDQm-_v2iue4wS23PiObDH9VLk5OlmU9zJpLrD5_E1OxZJrn8FlLh4-CfHnfX9lN-HFeOxNotDkk-5UH1-qcWMeVLE-lpiwEve37hqjc1YrPxyJ0qIuQN_LCIfCDqy8IUWwG3gne2GnR5vLD2Pw0P4t_u5uCT3f-ysDRDV2BexKPfgaCTZwA',
    span: 'lg:col-span-4',
  },
];

export const IMAGES = {
  heroBg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAP2iRRSKgMcDehCJtr3JgOIWvEr4zq6gwhu94ozXKsraiI_-OQnJ11jEkCsCZOl0SbBADm7C3BKE-6ycva1OcWQ6j_XrdYGEmt9IqLISplQff7hiYtbuwCmswgOrp9fcK_QgT73b2qNTGusYMSfXousfC7tJV2qR7J_0DH9AxY6NJaDLovJky-DHLhpnl3nkXsxTXwTD7Gt0pODk3cR_MmJ-F04-44LHuGhWRvjXmpqcNb-g17lYo1Vxw65u_8Oy9z7B0pUEl4rEI',
};
