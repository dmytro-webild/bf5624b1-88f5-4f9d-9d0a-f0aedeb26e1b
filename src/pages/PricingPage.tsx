import { useState } from "react";
import { Link } from "react-router-dom";
import MarkerText from "@/components/kit/MarkerText";
import SeoHead from "@/components/seo/SeoHead";
import { Check, ArrowRight, HelpCircle, ChevronDown, Sparkles, ShieldCheck, Zap } from "lucide-react";

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const plans = [
    {
      name: "Base Plan",
      price: "799",
      currency: "$",
      badge: "Essential Launch",
      description: "Ideal for single-page showcases, focused product launches, or high-impact landing pages.",
      features: [
        "1 Bespoke Interactive Page",
        "Custom Art Direction & Typography",
        "Mobile-Responsive & 60fps Motion",
        "Contact Form with Consent & Validation",
        "Basic Technical SEO Setup",
        "7-Day Delivery Turnaround",
        "14 Days Post-Launch Maintenance"
      ],
      ctaText: "Choose Base Plan",
      highlight: false
    },
    {
      name: "Small Business Plan",
      price: "2,499",
      currency: "$",
      badge: "Most Popular",
      description: "Complete digital presence for growing brands needing multi-page depth and CMS flexibility.",
      features: [
        "Up to 5 Custom Page Layouts",
        "Custom Kinetic Motion & 3D Micro-interactions",
        "Headless CMS Integration for Easy Updates",
        "Advanced SEO & Performance Tuning (<1s load)",
        "Custom Lead Forms & Analytics Setup",
        "2 Rounds of Collaborative Revisions",
        "30 Days Post-Launch Dedicated Support"
      ],
      ctaText: "Choose Small Business",
      highlight: true
    },
    {
      name: "Enterprise Plan",
      price: "4,999",
      currency: "$",
      badge: "Full Studio Scale",
      description: "Full studio experience for market leaders requiring custom WebGL 3D, design systems, and SLA.",
      features: [
        "Unlimited Custom Page Architecture",
        "Custom WebGL Shaders & 3D Particle Systems",
        "Complete Design System & Brand Asset Kit",
        "Multi-language & Global CDN Integration",
        "Full Code Ownership & Design Source Files",
        "Priority 24/7 Support & SLA Guarantee",
        "Dedicated Lead Designer & Tech Director"
      ],
      ctaText: "Choose Enterprise",
      highlight: false
    }
  ];

  const faqs = [
    {
      question: "What is the typical timeline for a project?",
      answer: "Base Plans are delivered within 7 to 10 days. Small Business plans take approximately 2 to 3 weeks, while Enterprise builds are scheduled across 4 to 6 weeks depending on custom WebGL complexity."
    },
    {
      question: "Are there any hidden monthly fees?",
      answer: "No. All our pricing tiers are transparent project-based rates. Hosting, domain registration, or third-party API subscriptions (if any) are paid directly to those providers."
    },
    {
      question: "Can we request a custom plan tailored to our exact scope?",
      answer: "Absolutely. If your project falls between tiers or requires specialized technical integrations, contact our studio team and we will craft a customized proposal."
    },
    {
      question: "How do payments and milestones work?",
      answer: "We split payments into standard milestones: 50% upfront to reserve studio schedule and 50% upon final approval and handover."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-6 md:px-12 relative overflow-hidden">
      <SeoHead
        title="Pricing Plans | Webnox Studios - Transparent Web Design Packages"
        description="Explore Webnox Studios transparent pricing plans: Base Plan ($799), Small Business Plan ($2,499), and Enterprise Plan ($4,999). 100% SEO, AEO, and GEO optimized."
      />
      {/* Grid pattern background */}
      <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-20">
        {/* Header */}
        <div className="text-center space-y-6 max-w-3xl mx-auto pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
            Transparent Pricing
          </p>
          <MarkerText as="h1" className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92] tracking-tight">
            Predictable investment for world-class web craft.
          </MarkerText>
          <p className="text-base md:text-lg text-white/60 leading-relaxed font-sans">
            Choose the package that aligns with your ambitious vision. Every plan includes custom art direction, responsive design, and 60fps performance.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col justify-between rounded-3xl border p-8 md:p-10 backdrop-blur-xl transition-all duration-300 ${
                plan.highlight
                  ? "border-white/40 bg-gradient-to-b from-white/[0.08] to-white/[0.03] shadow-[0_0_50px_rgba(255,255,255,0.08)] scale-[1.02]"
                  : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full border border-white/30 bg-white text-black px-4 py-1 text-xs font-mono uppercase tracking-widest font-semibold">
                  {plan.badge}
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-2">
                  {!plan.highlight && (
                    <span className="font-mono text-xs uppercase tracking-widest text-white/40">
                      {plan.badge}
                    </span>
                  )}
                  <h2 className="font-(family-name:--font-heading) text-3xl text-white">
                    {plan.name}
                  </h2>
                  <p className="text-xs md:text-sm text-white/60 min-h-[40px] leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                <div className="border-t border-b border-white/10 py-6 my-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-mono text-white/70">{plan.currency}</span>
                    <span className="font-(family-name:--font-heading) text-5xl md:text-6xl text-white">
                      {plan.price}
                    </span>
                    <span className="font-mono text-xs text-white/40 ml-2">/ project</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/50">
                    What's included:
                  </p>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-xs md:text-sm text-white/80">
                        <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8 mt-6">
                <Link
                  to="/contact"
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-sm font-medium transition-all duration-300 ${
                    plan.highlight
                      ? "bg-white text-black hover:scale-[1.03] active:scale-[0.98]"
                      : "border border-white/20 bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Value Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 space-y-3">
            <Sparkles className="h-6 w-6 text-white/70" />
            <h3 className="font-(family-name:--font-heading) text-xl text-white">No Templates Ever</h3>
            <p className="text-xs text-white/60 leading-relaxed">
              Every design is conceptualized specifically for your brand identity and market position.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 space-y-3">
            <Zap className="h-6 w-6 text-white/70" />
            <h3 className="font-(family-name:--font-heading) text-xl text-white">60fps Guaranteed</h3>
            <p className="text-xs text-white/60 leading-relaxed">
              Silky smooth scrolling and fluid micro-interactions engineered for maximum visual impact.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 space-y-3">
            <ShieldCheck className="h-6 w-6 text-white/70" />
            <h3 className="font-(family-name:--font-heading) text-xl text-white">Full IP Transfer</h3>
            <p className="text-xs text-white/60 leading-relaxed">
              You retain 100% ownership of code, assets, and design files upon final completion.
            </p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="space-y-8 max-w-3xl mx-auto pt-8">
          <div className="text-center space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
              Questions & Answers
            </p>
            <h2 className="font-(family-name:--font-heading) text-3xl md:text-4xl text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden transition-colors duration-200"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full text-left p-6 flex items-center justify-between gap-4 font-sans text-sm md:text-base font-medium text-white hover:text-white/80"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="h-4 w-4 text-white/50 shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 text-xs md:text-sm text-white/60 leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-10 text-center space-y-4">
          <h2 className="font-(family-name:--font-heading) text-3xl text-white">
            Need a custom arrangement?
          </h2>
          <p className="text-sm text-white/60 max-w-lg mx-auto">
            We work with selected clients on bespoke retainer structures, technical audits, and specialized WebGL projects.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-medium text-black transition-transform duration-300 hover:scale-[1.04]"
            >
              <span>Contact Studio Team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
