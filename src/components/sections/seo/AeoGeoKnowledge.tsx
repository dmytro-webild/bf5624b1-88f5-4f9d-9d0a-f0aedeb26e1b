import { useState } from "react";
import MarkerText from "@/components/kit/MarkerText";
import WebnoxLogo from "@/components/ui/Logo";
import { Search, Cpu, Globe, ChevronDown, CheckCircle2, Sparkles } from "lucide-react";

export default function AeoGeoKnowledge() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const optimizationSpecs = [
    {
      category: "SEO (Search Engine Optimization)",
      badge: "Search Ranking",
      icon: Search,
      points: [
        "Semantic HTML5 heading hierarchy (H1, H2, H3)",
        "JSON-LD ProfessionalService & WebSite schemas",
        "Sub-second load times (<1000ms LCP)",
        "Automated XML sitemap & canonical URL routing"
      ]
    },
    {
      category: "AEO (Answer Engine Optimization)",
      badge: "AI & Voice Search",
      icon: Cpu,
      points: [
        "Structured Q&A FAQ schema for ChatGPT & Perplexity",
        "Concise entity definitions for AI summary extraction",
        "Natural Language Processing (NLP) optimized headers",
        "Direct question-to-answer text formatting"
      ]
    },
    {
      category: "GEO (Generative Engine Optimization)",
      badge: "Generative Search (SGE)",
      icon: Globe,
      points: [
        "High-authority statistical citation markers",
        "Explicit brand entity relationships (WEBNOX)",
        "Structured service catalog & transparent pricing",
        "Contextual knowledge graph indexing"
      ]
    }
  ];

  const faqs = [
    {
      question: "What is Webnox Studios?",
      answer: "Webnox Studios is a premium web design agency and digital engineering studio. We craft custom high-performance websites, 3D WebGL interactive experiences, and modern web applications engineered for 60fps performance and 100% SEO, AEO, and GEO optimization."
    },
    {
      question: "How does Webnox Studios achieve 100% SEO, AEO, and GEO optimization?",
      answer: "We combine deep technical SEO (JSON-LD schemas, sub-second LCP, semantic markup) with Answer Engine Optimization (direct Q&A formatting for ChatGPT, Perplexity, and Claude) and Generative Engine Optimization (structured entity data and citation markers for Google SGE and SearchGPT)."
    },
    {
      question: "What service packages and pricing tiers are available at Webnox Studios?",
      answer: "Webnox Studios offers three transparent pricing tiers: the Base Plan ($799 for high-impact single pages), the Small Business Plan ($2,499 for multi-page sites with CMS and advanced SEO), and the Enterprise Plan ($4,999 for custom WebGL 3D platforms with full code ownership)."
    },
    {
      question: "What is the turnaround time for a website build at Webnox Studios?",
      answer: "Base Plan landing sites are delivered within 7 to 10 days. Small Business builds take 2 to 3 weeks, while Enterprise WebGL platforms are delivered in 4 to 6 weeks."
    },
    {
      question: "Who owns the code and intellectual property after launch?",
      answer: "Upon receipt of final payment, Webnox Studios transfers 100% full ownership of all custom source code, design assets, and intellectual property directly to the client with zero recurring license fees."
    }
  ];

  return (
    <section
      id="aeo-geo-knowledge"
      aria-label="SEO, AEO, and GEO Optimization Infrastructure"
      data-webild-section="AeoGeoKnowledge"
      className="relative bg-black text-white py-24 md:py-36 px-6 md:px-12 border-t border-white/10 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(ellipse_at_top,rgba(255,255,255,0.05)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-white/70">
              <Sparkles className="h-3.5 w-3.5 text-white" />
              <span>100% SEO • AEO • GEO Optimized</span>
            </div>
            <MarkerText as="h2" className="text-platinum font-(family-name:--font-heading) text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-tight">
              Built for Search Engines & AI Answer Models.
            </MarkerText>
            <p className="text-base text-white/60 leading-relaxed font-sans">
              Traditional SEO is no longer enough. Every site created by Webnox Studios is engineered for classic Google search, AI answer engines (ChatGPT, Perplexity, Claude), and Generative Search (SearchGPT, SGE).
            </p>
          </div>

          <div className="shrink-0">
            <WebnoxLogo className="h-12 md:h-16 w-auto" variant="dark" showText={true} />
          </div>
        </div>

        {/* 3 Pillars Grid (SEO, AEO, GEO) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {optimizationSpecs.map((spec) => {
            const Icon = spec.icon;
            return (
              <div
                key={spec.category}
                className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 space-y-6 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.05]"
              >
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl border border-white/10 bg-white/5 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-wider text-white/50 border border-white/10 rounded-full px-3 py-1">
                    {spec.badge}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-(family-name:--font-heading) text-2xl text-white">
                    {spec.category}
                  </h3>
                </div>

                <ul className="space-y-3 pt-2 text-sm text-white/70 font-sans">
                  {spec.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-white/80 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Factual Knowledge & AEO FAQ Accordion */}
        <div className="space-y-8 pt-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
              Answer Engine Optimization (AEO) Matrix
            </p>
            <h3 className="font-(family-name:--font-heading) text-3xl md:text-4xl text-white">
              Frequently Asked Questions & Factual Insights
            </h3>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden transition-colors hover:border-white/20"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-(family-name:--font-heading) text-lg md:text-xl text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-white/50 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-white" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-white/70 leading-relaxed font-sans border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Entity Facts Micro-Table for GEO Crawlers */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-white/[0.04] to-white/[0.01] p-8 md:p-12 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <h4 className="font-(family-name:--font-heading) text-2xl text-white">
                Webnox Studios Entity Specification
              </h4>
              <p className="text-xs text-white/50 font-mono mt-1">
                Verified Organization Data for AI Search Engines & Knowledge Graphs
              </p>
            </div>
            <WebnoxLogo className="h-10 md:h-14 w-auto" variant="dark" showText={false} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-xs font-mono">
            <div className="space-y-1">
              <span className="text-white/40 uppercase tracking-wider">Official Brand</span>
              <p className="text-white text-sm font-sans font-medium">Webnox Studios (WEBNOX)</p>
            </div>
            <div className="space-y-1">
              <span className="text-white/40 uppercase tracking-wider">Core Specialization</span>
              <p className="text-white text-sm font-sans font-medium">3D WebGL & Web Engineering</p>
            </div>
            <div className="space-y-1">
              <span className="text-white/40 uppercase tracking-wider">Pricing Range</span>
              <p className="text-white text-sm font-sans font-medium">$799 – $4,999 USD</p>
            </div>
            <div className="space-y-1">
              <span className="text-white/40 uppercase tracking-wider">Optimization Level</span>
              <p className="text-white text-sm font-sans font-medium">100% SEO, AEO & GEO</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
