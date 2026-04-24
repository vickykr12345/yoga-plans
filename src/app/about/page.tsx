import Link from "next/link";
import Image from "next/image";
import { Award, Heart, Users, Target, Star, CheckCircle } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Mindfulness First",
      description:
        "We believe yoga is more than physical exercise. It's a path to mindfulness, self-awareness, and inner peace.",
    },
    {
      icon: Users,
      title: "Inclusive Community",
      description:
        "Every body is a yoga body. Our programs welcome practitioners of all shapes, sizes, and abilities.",
    },
    {
      icon: Target,
      title: "Evidence-Based",
      description:
        "Our methods are rooted in both ancient wisdom and modern science for optimal results.",
    },
    {
      icon: Award,
      title: "Expert Guidance",
      description:
        "Learn from certified instructors with decades of combined experience in diverse yoga traditions.",
    },
  ];

  const team = [
    {
      name: "Maya Chen",
      role: "Founder & Lead Instructor",
      bio: "15+ years teaching Hatha and Vinyasa. Certified Yoga Alliance E-RYT 500.",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    },
    {
      name: "David Park",
      role: "Meditation Specialist",
      bio: "Former Buddhist monk with expertise in mindfulness-based stress reduction.",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    },
    {
      name: "Sarah Johnson",
      role: "Yin Yoga Expert",
      bio: "Specializes in restorative practices and trauma-informed yoga therapy.",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    },
    {
      name: "Raj Patel",
      role: "Ashtanga Instructor",
      bio: "Traditionally trained in Mysore, India. Focus on strength and flexibility.",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-20 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700"></div>
        <div className="absolute inset-0 bg-gradient-mesh opacity-50"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Our Story
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            PranaFlow was born from a simple belief: everyone deserves access to
            transformative yoga practices. Founded in 2019, we have grown into a
            global community of over 50,000 practitioners.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-violet-50/20 to-white"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-8 lg:p-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              To make authentic, high-quality yoga instruction accessible to
              everyone, everywhere. We combine ancient wisdom with modern
              technology to create transformative experiences that nurture body,
              mind, and spirit.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { number: "50K+", label: "Active Members" },
                { number: "200+", label: "Video Sessions" },
                { number: "98%", label: "Satisfaction Rate" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-gradient mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gradient-to-b from-white via-cyan-50/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="badge-glass px-4 py-2 text-sm font-medium text-violet-700 mb-4 inline-block">
              Our Values
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="glass-card p-6 lg:p-8 flex gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shrink-0">
                  <value.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-pink-50/20 to-white"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="badge-glass px-4 py-2 text-sm font-medium text-violet-700 mb-4 inline-block">
              Our Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Meet Your Instructors
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              World-class teachers dedicated to guiding you on your yoga
              journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="glass-card p-6 text-center group"
              >
                <div
                  className="w-24 h-24 rounded-full mx-auto mb-4 bg-cover bg-center ring-4 ring-violet-100 group-hover:ring-violet-300 transition-all"
                  style={{ backgroundImage: `url(${member.image})` }}
                ></div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-violet-600 mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700"></div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Join Our Community?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Start your transformation today with a program designed just for
            you.
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-violet-700 font-semibold rounded-2xl hover:shadow-2xl hover:scale-105 transition-all"
          >
            Explore Programs <Star className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
