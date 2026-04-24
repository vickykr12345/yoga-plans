export interface User {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
  createdAt: string;
}

export interface YogaPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  duration: string;
  level: "beginner" | "intermediate" | "advanced";
  features: string[];
  image: string;
  popular?: boolean;
  sessions: number;
}

export interface CartItem {
  plan: YogaPlan;
  quantity: number;
}

export interface Order {
  id: string;
  userId?: string;
  guestEmail?: string;
  items: CartItem[];
  total: number;
  status: "pending" | "completed" | "cancelled";
  createdAt: string;
  paymentMethod?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  plan: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
