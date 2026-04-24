import type { YogaPlan, Testimonial, FaqItem, Feature } from "@/types";

export const yogaPlans: YogaPlan[] = [
  {
    id: "1",
    name: "Morning Sunrise Flow",
    description:
      "Start your day with energizing sun salutations and gentle stretches designed to awaken your body and mind.",
    price: 29.99,
    originalPrice: 49.99,
    duration: "4 weeks",
    level: "beginner",
    sessions: 20,
    features: [
      "20 guided video sessions",
      "15-20 minutes per session",
      "Downloadable meditation audio",
      "Progress tracking",
      "Beginner-friendly instructions",
      "Lifetime access",
    ],
    image:
      "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=400&h=300&fit=crop",
    popular: false,
  },
  {
    id: "2",
    name: "Power Vinyasa Journey",
    description:
      "Build strength, flexibility, and endurance with this dynamic flow sequence perfect for intermediate practitioners.",
    price: 49.99,
    originalPrice: 79.99,
    duration: "8 weeks",
    level: "intermediate",
    sessions: 40,
    features: [
      "40 advanced flow sessions",
      "30-45 minutes per session",
      "Strength & flexibility focus",
      "Breathwork techniques",
      "Nutrition guide included",
      "Community access",
      "Certificate of completion",
    ],
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
    popular: true,
  },
  {
    id: "3",
    name: "Mindful Meditation Mastery",
    description:
      "Deepen your meditation practice with guided sessions focusing on mindfulness, breath awareness, and inner peace.",
    price: 39.99,
    originalPrice: 59.99,
    duration: "6 weeks",
    level: "beginner",
    sessions: 30,
    features: [
      "30 guided meditations",
      "10-30 minutes per session",
      "Sleep meditation library",
      "Stress relief techniques",
      "Breathing exercises",
      "Progress journal templates",
    ],
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop",
    popular: false,
  },
  {
    id: "4",
    name: "Advanced Asana Training",
    description:
      "Master complex poses and transitions with detailed breakdowns and progressive training sequences.",
    price: 79.99,
    originalPrice: 129.99,
    duration: "12 weeks",
    level: "advanced",
    sessions: 60,
    features: [
      "60 advanced sessions",
      "45-60 minutes per session",
      "Arm balance tutorials",
      "Inversion progressions",
      "Backbend deep dives",
      "1-on-1 feedback sessions",
      "Advanced anatomy guide",
      "Private community",
    ],
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop",
    popular: false,
  },
  {
    id: "5",
    name: "Yin Yoga & Flexibility",
    description:
      "Release tension and increase flexibility with slow, restorative poses held for extended periods.",
    price: 34.99,
    originalPrice: 54.99,
    duration: "6 weeks",
    level: "beginner",
    sessions: 24,
    features: [
      "24 yin yoga sessions",
      "20-40 minutes per session",
      "Fascia release techniques",
      "Joint mobility exercises",
      "Relaxation music library",
      "Flexibility assessment",
    ],
    image:
      "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400&h=300&fit=crop",
    popular: false,
  },
  {
    id: "6",
    name: "Complete Transformation",
    description:
      "The ultimate yoga journey combining asana, pranayama, meditation, and lifestyle guidance for total well-being.",
    price: 149.99,
    originalPrice: 249.99,
    duration: "16 weeks",
    level: "intermediate",
    sessions: 100,
    features: [
      "100 comprehensive sessions",
      "All levels welcome",
      "Full body transformation",
      "Meal plans & recipes",
      "Daily meditation library",
      "Weekly live Q&A sessions",
      "Personal coach support",
      "VIP community access",
      "Certificate of mastery",
    ],
    image:
      "https://images.unsplash.com/photo-1599447421405-0c1a1143826c?w=400&h=300&fit=crop",
    popular: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    comment:
      "PranaFlow has completely transformed my morning routine. I feel more energized and focused throughout the day. The instructors are amazing!",
    plan: "Morning Sunrise Flow",
  },
  {
    id: "2",
    name: "Michael Chen",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    comment:
      "As someone who struggled with stress and anxiety, the meditation programs have been life-changing. I sleep better and feel more at peace.",
    plan: "Mindful Meditation Mastery",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 5,
    comment:
      "The Power Vinyasa program pushed me beyond my limits. I've gained so much strength and flexibility. Highly recommend!",
    plan: "Power Vinyasa Journey",
  },
  {
    id: "4",
    name: "David Kim",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    rating: 5,
    comment:
      "The Complete Transformation program was worth every penny. It's like having a personal yoga studio at home.",
    plan: "Complete Transformation",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Do I need any prior yoga experience?",
    answer:
      "Not at all! We offer programs for all levels, from complete beginners to advanced practitioners. Each program clearly indicates its difficulty level, and our beginner courses start from the very basics.",
  },
  {
    question: "What equipment do I need?",
    answer:
      "For most programs, you'll need a yoga mat and comfortable clothing. Some advanced programs may recommend props like blocks, straps, or bolsters, but these are optional and we always provide modifications.",
  },
  {
    question: "How long do I have access to the programs?",
    answer:
      "Once you purchase a program, you have lifetime access to all the content. You can revisit the sessions anytime, at your own pace, and download any supplementary materials.",
  },
  {
    question: "Can I practice at my own pace?",
    answer:
      "Absolutely! All our sessions are pre-recorded, so you can practice whenever it suits your schedule. Pause, rewind, or repeat any session as many times as you need.",
  },
  {
    question: "What if I'm not satisfied?",
    answer:
      "We offer a 30-day money-back guarantee on all our programs. If you're not completely satisfied with your purchase, simply reach out to us for a full refund.",
  },
  {
    question: "Are the programs suitable for injuries or limitations?",
    answer:
      "Many of our instructors have experience working with various physical limitations. Each session includes modifications and alternatives. However, we always recommend consulting with your healthcare provider before starting any new exercise program.",
  },
];

export const features: Feature[] = [
  {
    icon: "play",
    title: "HD Video Sessions",
    description:
      "Crystal-clear 4K video quality with multiple camera angles for perfect form guidance.",
  },
  {
    icon: "users",
    title: "Expert Instructors",
    description:
      "Learn from certified yoga teachers with decades of combined experience.",
  },
  {
    icon: "clock",
    title: "Practice Anytime",
    description:
      "24/7 access to all content. Fit yoga into your schedule, not the other way around.",
  },
  {
    icon: "smartphone",
    title: "Mobile Friendly",
    description: "Stream on any device - phone, tablet, laptop, or smart TV.",
  },
  {
    icon: "download",
    title: "Offline Access",
    description:
      "Download sessions and practice anywhere, even without internet.",
  },
  {
    icon: "heart",
    title: "Community Support",
    description:
      "Join thousands of practitioners in our supportive online community.",
  },
];

export const stats = [
  { value: "50K+", label: "Active Members" },
  { value: "200+", label: "Video Sessions" },
  { value: "4.9", label: "Average Rating" },
  { value: "50+", label: "Countries" },
];
