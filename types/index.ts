export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  title: string;
  icon: string;
  photo: string;
  description: string;
  tags: string[];
}

export interface SkillBarItem {
  name: string;
  pct: number;
}

export interface ProjectItem {
  title: string;
  type: string;
  emoji: string;
  gradient: string;
  description: string;
  result: string;
  resultIcon: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  stars: number;
  initial: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export type ToastVariant = "success" | "error";

export interface ToastState {
  id: number;
  message: string;
  variant: ToastVariant;
}
