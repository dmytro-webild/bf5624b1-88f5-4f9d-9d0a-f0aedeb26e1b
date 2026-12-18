import { Link } from "react-router-dom";
import MarkerText from "@/components/kit/MarkerText";
import WebnoxLogo from "@/components/ui/Logo";
import SeoHead from "@/components/seo/SeoHead";
import { Sparkles, Compass, ShieldCheck, Zap, ArrowRight, Check } from "lucide-react";

export default function AboutPage() {
  const pillars = [
    {
      icon: Sparkles,
      number: "01",
      title: "Art Direction & Motion",
      description: "We don't use templates. Every layout, typography selection, and kinetic interaction is built from scratch to turn casual visitors into passionate advocates."
    },
    {
      icon: Zap,
      number: "02",
      title: "Uncompromising Speed",
      description: "60fps frame budgets, optimized WebGL shaders, and ultra-lean code assets ensure every experience feels instantaneous on mobile and desktop alike."
    },
    {
      icon: Compass,
      number: "03",
      title: "Strategic Impact",
      description: "Striking design must deliver measurable outcomes. We structure user journeys to guide visitors seamlessly from curiosity to conversion."
    },
    {
      icon: ShieldCheck,
      number: "04",
      title: "End-to-End Mastery",
      description: "From identity design and 3D prototyping to custom development and post-launch optimization, we handle every detail under one roof."
    }
  ];

  const stats = [
    { value: "40+", label: "Sites Shipped Worldwide" },
    { value: "60fps", label: "Fluid Motion Budget" },
    { value: "3.4x", label: "Average Lead Lift" },
    { value: "100%", label: "Custom Architecture" }
  ];

  const disciplines = [
    {
      title: "Creative Direction",
      tagline: "Atmosphere, typography & brand narrative",
      details: ["Visual identity & logo systems", "Custom typography pairings", "Art direction & interactive concepts"]
    },
    {
      title: "Kinetic Development",
      tagline: "High-performance code & 3D WebGL",
      details: ["React, TypeScript & Tailwind", "WebGL 3D particle systems", "Smooth scroll & custom shaders"]
    },
    {
      title: "Growth & Optimization",
      tagline: "Structure engineered for conversion",
      details: ["Technical SEO & structured data", "Performance optimization (<1s load)", "Analytics & conversion tracking"]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-6 md:px-12 relative overflow-hidden">
      <SeoHead
        title="About Us | Webnox Studios - Premium Web Design Studio"
        description="Learn about Webnox Studios, our philosophy of craft without compromise, kinetic 3D WebGL development, and 100% SEO, AEO, and GEO optimization."
      />
      {/* Background ambient glow & grid pattern */}
      <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-24">
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-3xl mx-auto pt-8 flex flex-col items-center">
          <div className="mb-2">
            <WebnoxLogo className="h-16 md:h-24 w-auto" variant="dark" showText={true} />
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
            About Webnox Studios
          </p>
          <MarkerText as="h1" className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92] tracking-tight">
            We build websites people fall into.
          </MarkerText>
          <p className="text-base md:text-lg text-white/60 leading-relaxed font-sans">
            Webnox Studios is an independent web design and development studio. We create digital experiences that blend high-craft aesthetic art direction with cutting-edge front-end engineering.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 md:p-8 text-center space-y-2 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div className="font-(family-name:--font-heading) text-4xl md:text-5xl text-white">
                {stat.value}
              </div>
              <div className="font-mono text-xs uppercase tracking-[0.15em] text-white/50">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Our Approach / Pillars */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              Our Philosophy
            </p>
            <h2 className="font-(family-name:--font-heading) text-3xl md:text-5xl text-white">
              Craft without compromise
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 space-y-5 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white group-hover:scale-105 transition-transform duration-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-sm text-white/40">{pillar.number}</span>
                  </div>
                  <h3 className="font-(family-name:--font-heading) text-2xl text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed font-sans">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Disciplines / Studio Capabilities */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              Core Capabilities
            </p>
            <h2 className="font-(family-name:--font-heading) text-3xl md:text-5xl text-white">
              What sets us apart
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {disciplines.map((disc) => (
              <div
                key={disc.title}
                className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <h3 className="font-(family-name:--font-heading) text-2xl text-white">
                    {disc.title}
                  </h3>
                  <p className="font-mono text-xs text-white/50 tracking-wider">
                    {disc.tagline}
                  </p>
                </div>
                <ul className="space-y-3 border-t border-white/10 pt-6">
                  {disc.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-3 text-xs md:text-sm text-white/70">
                      <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-xl p-10 md:p-14 text-center space-y-6">
          <h2 className="font-(family-name:--font-heading) text-3xl md:text-5xl text-white max-w-2xl mx-auto leading-tight">
            Ready to build a site people can't stop talking about?
          </h2>
          <p className="text-sm md:text-base text-white/60 max-w-xl mx-auto">
            Explore our pricing tiers or get in touch for a custom proposal tailored to your vision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-medium text-black transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98]"
            >
              <span>View Pricing Plans</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-white/10"
            >
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
