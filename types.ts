
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  colorClass: string;
  bgClass: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description?: string;
  imageUrl: string;
  span?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
