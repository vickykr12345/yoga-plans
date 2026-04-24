import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Star,
  CheckCircle,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { yogaPlans, testimonials, faqs, features, stats } from "@/data";

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Stats */}
      <StatsSection />

      {/* Section 3: Features */}
      <FeaturesSection />

      {/* Section 4: Programs */}
      <ProgramsSection />

      {/* Section 5: How It Works */}
      <HowItWorksSection />

      {/* Section 6: Testimonials */}
      <TestimonialsSection />

      {/* Section 7: Pricing */}
      <PricingSection />

      {/* Section 8: FAQ */}
      <FaqSection />

      {/* Section 9: CTA */}
      <CtaSection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-hero animate-gradient"></div>
      <div className="absolute inset-0 bg-gradient-mesh"></div>

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-violet-400 rounded-full blur-[80px] opacity-50 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-cyan-400 rounded-full blur-[100px] opacity-40 animate-float"></div>
      <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-pink-400 rounded-full blur-[60px] opacity-40 animate-float"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 badge-glass px-4 py-2 mb-8">
          <Sparkles className="w-4 h-4 text-violet-600" />
          <span className="text-sm font-medium text-violet-700">
            New: AI-Powered Progress Tracking
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Find Your Inner
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-pink-300">
            Peace & Strength
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Expert-led yoga programs designed for every level. Transform your
          practice with personalized guidance, HD videos, and a supportive
          community.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/pricing"
            className="w-full sm:w-auto px-8 py-4 bg-white text-violet-700 font-semibold rounded-2xl hover:shadow-2xl hover:scale-105 transition-all text-center"
          >
            Start Your Journey
          </Link>
          <Link
            href="/about"
            className="w-full sm:w-auto px-8 py-4 glass text-white font-semibold rounded-2xl hover:shadow-2xl transition-all text-center"
          >
            Learn More
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 flex items-center justify-center gap-8 text-white/60 text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>30-Day Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>Lifetime Access</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>Expert Teachers</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-white/60" />
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-6 lg:p-8 text-center group"
            >
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-violet-50/30 to-white"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="badge-glass px-4 py-2 text-sm font-medium text-violet-700 mb-4 inline-block">
            Why Choose PranaFlow
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need for
            <br />
            <span className="text-gradient">Your Practice</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            World-class features designed to support your yoga journey, from
            beginner to advanced.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass-card p-6 lg:p-8 group hover:border-violet-200"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FeatureIcon icon={feature.icon} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureIcon({ icon }: { icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    play: (
      <svg
        className="w-5 h-5 text-white"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
      </svg>
    ),
    users: (
      <svg
        className="w-5 h-5 text-white"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
      </svg>
    ),
    clock: (
      <svg
        className="w-5 h-5 text-white"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
          clipRule="evenodd"
        />
      </svg>
    ),
    smartphone: (
      <svg
        className="w-5 h-5 text-white"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
      </svg>
    ),
    download: (
      <svg
        className="w-5 h-5 text-white"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
          clipRule="evenodd"
        />
      </svg>
    ),
    heart: (
      <svg
        className="w-5 h-5 text-white"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
          clipRule="evenodd"
        />
      </svg>
    ),
  };
  return icons[icon] || null;
}

function ProgramsSection() {
  const featured = yogaPlans.slice(0, 3);

  return (
    <section className="section-padding bg-gradient-to-b from-white via-cyan-50/20 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="badge-glass px-4 py-2 text-sm font-medium text-violet-700 mb-4 inline-block">
            Our Programs
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Curated Yoga Programs
            <br />
            <span className="text-gradient">For Every Level</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            From gentle morning flows to advanced asana training, find the
            perfect program for your practice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featured.map((plan) => (
            <div key={plan.id} className="glass-card overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url(${plan.image})` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-medium">
                    {plan.level}
                  </span>
                  <span className="px-3 py-1 bg-violet-600 rounded-full text-white text-xs font-medium">
                    {plan.duration}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {plan.description}
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-violet-700">
                      ${plan.price}
                    </span>
                    {plan.originalPrice && (
                      <span className="text-sm text-gray-400 line-through ml-2">
                        ${plan.originalPrice}
                      </span>
                    )}
                  </div>
                  <Link
                    href="/pricing"
                    className="flex items-center gap-1 text-sm font-medium text-violet-600 hover:text-violet-700 transition-colors"
                  >
                    Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-8 py-4 glass-button rounded-2xl text-white font-semibold hover:shadow-2xl transition-all"
          >
            View All Programs <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Choose Your Path",
      description:
        "Browse our curated programs and select the one that aligns with your goals and experience level.",
    },
    {
      number: "02",
      title: "Practice Anywhere",
      description:
        "Access HD video sessions on any device. Practice at home, in the studio, or while traveling.",
    },
    {
      number: "03",
      title: "Track Progress",
      description:
        "Monitor your journey with built-in progress tracking, streak counters, and achievement badges.",
    },
    {
      number: "04",
      title: "Join Community",
      description:
        "Connect with fellow practitioners, share experiences, and get inspired by the PranaFlow community.",
    },
  ];

  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-violet-50/20 to-white"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="badge-glass px-4 py-2 text-sm font-medium text-violet-700 mb-4 inline-block">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Your Yoga Journey in
            <br />
            <span className="text-gradient">4 Simple Steps</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={step.number} className="relative group">
              <div className="glass-card p-6 lg:p-8 text-center h-full group-hover:border-violet-300 transition-colors">
                <div className="text-5xl font-bold text-violet-200 mb-4 group-hover:text-violet-300 transition-colors">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-violet-300 to-transparent"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-white via-pink-50/20 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="badge-glass px-4 py-2 text-sm font-medium text-violet-700 mb-4 inline-block">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Loved by Thousands of
            <br />
            <span className="text-gradient">Yoga Practitioners</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="glass-card p-6 lg:p-8">
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-14 h-14 rounded-full bg-cover bg-center ring-2 ring-violet-200"
                  style={{ backgroundImage: `url(${testimonial.avatar})` }}
                ></div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-violet-600">{testimonial.plan}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed">
                &ldquo;{testimonial.comment}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const featured = yogaPlans.filter((p) => p.popular);

  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-violet-50/20 to-white"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="badge-glass px-4 py-2 text-sm font-medium text-violet-700 mb-4 inline-block">
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Popular Programs
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Start your transformation today with our most loved programs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {featured.map((plan) => (
            <div
              key={plan.id}
              className="glass-card p-8 relative overflow-hidden group"
            >
              {plan.popular && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold rounded-full">
                  POPULAR
                </div>
              )}
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {plan.name}
              </h3>
              <p className="text-gray-600 text-sm mb-6">{plan.description}</p>

              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold text-gradient">
                  ${plan.price}
                </span>
                {plan.originalPrice && (
                  <span className="text-lg text-gray-400 line-through">
                    ${plan.originalPrice}
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.slice(0, 4).map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/pricing`}
                className="block w-full py-3 text-center glass-button rounded-xl"
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-violet-600 hover:text-violet-700 font-medium transition-colors"
          >
            View all programs and pricing <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section
      id="faq"
      className="section-padding bg-gradient-to-b from-white via-cyan-50/20 to-white"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="badge-glass px-4 py-2 text-sm font-medium text-violet-700 mb-4 inline-block">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked
            <br />
            <span className="text-gradient">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="glass-card p-6 group">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-violet-700 transition-colors">
                {faq.question}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-400 rounded-full blur-[150px] opacity-30"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-[150px] opacity-30"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to Begin Your
          <br />
          Transformation?
        </h2>
        <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
          Join 50,000+ practitioners who have transformed their lives with
          PranaFlow. Start with a free trial today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/pricing"
            className="w-full sm:w-auto px-8 py-4 bg-white text-violet-700 font-semibold rounded-2xl hover:shadow-2xl hover:scale-105 transition-all text-center"
          >
            Start Free Trial
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 glass text-white font-semibold rounded-2xl hover:shadow-2xl transition-all text-center"
          >
            Contact Us
          </Link>
        </div>

        <p className="mt-8 text-white/60 text-sm">
          No credit card required. Cancel anytime.
        </p>
      </div>
    </section>
  );
}
