import MarkerText from "@/components/kit/MarkerText";
import SeoHead from "@/components/seo/SeoHead";
import { ShieldCheck, FileText, Lock, Scale, Clock, Mail } from "lucide-react";

export default function TermsPage() {
  const sections = [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      icon: ShieldCheck,
      content: `By accessing or using the services provided by Webnox Studios ("Studio", "we", "us", or "our"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree to these Terms, you must refrain from utilizing our services, website, or engagement proposals.`
    },
    {
      id: "services",
      title: "2. Services & Project Scope",
      icon: FileText,
      content: `Webnox Studios provides custom website design, front-end development, motion graphics, and technical optimization services. Specific project deliverables, milestone timelines, and scopes are outlined in your individual proposal or chosen service package (Base Plan, Small Business Plan, or Enterprise Plan). Any modifications or extra feature requests outside the agreed scope will require a formal change request.`
    },
    {
      id: "pricing",
      title: "3. Pricing, Fees & Payment Terms",
      icon: Scale,
      content: `Prices for our standard packages are set at $799 for the Base Plan, $2,499 for the Small Business Plan, and $4,999 for the Enterprise Plan, or as otherwise specified in a custom written quotation. Payments are structured on a milestone basis, typically requiring a 50% non-refundable deposit prior to project commencement and 50% upon final delivery prior to full site deployment.`
    },
    {
      id: "ip",
      title: "4. Intellectual Property & Ownership",
      icon: Lock,
      content: `Upon receipt of full and final payment, Webnox Studios transfers all exclusive rights, title, and intellectual property ownership of the final website deliverables, design files, and custom source code to the client. The Studio retains the right to display the completed work and non-confidential project assets in its portfolio, case studies, and promotional media.`
    },
    {
      id: "revisions",
      title: "5. Client Responsibilities & Revisions",
      icon: Clock,
      content: `Clients agree to provide required content, media assets, branding guidelines, and timely feedback during designated review windows. Revisions included in each tier (1 for Base, 2 for Small Business, multi-pass for Enterprise) cover visual refinements within scope. Structural redesigns requested after milestone sign-off may incur additional hourly fees.`
    },
    {
      id: "data-privacy",
      title: "6. Data Privacy & Consent",
      icon: ShieldCheck,
      content: `We process personal details collected through our contact and project inquiry forms in strict accordance with data protection regulations. By submitting our contact form and selecting the consent checkbox, you grant Webnox Studios permission to store your provided information and communicate regarding your project inquiry.`
    },
    {
      id: "liability",
      title: "7. Warranties & Limitation of Liability",
      icon: Scale,
      content: `Webnox Studios warrants that deliverables will operate according to agreed functional specifications at launch. In no event shall Webnox Studios be liable for indirect, incidental, or consequential damages, lost profits, or third-party platform downtime beyond the total fees paid by the client for the specific engagement.`
    },
    {
      id: "contact-terms",
      title: "8. Governing Law & Contact Information",
      icon: Mail,
      content: `These Terms shall be governed by and construed under applicable commercial laws. For any legal inquiries or clarifications regarding these Terms and Conditions, please reach out to our studio team via our official contact form.`
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-6 md:px-12 relative overflow-hidden">
      <SeoHead
        title="Terms & Conditions | Webnox Studios - Client Agreement"
        description="Read the Terms and Conditions for Webnox Studios engagements, intellectual property ownership, service SLAs, and data privacy consent."
      />
      {/* Grid pattern background */}
      <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-6 pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
            Legal Terms & Policies
          </p>
          <MarkerText as="h1" className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] tracking-tight">
            Terms and Conditions
          </MarkerText>
          <p className="text-sm md:text-base text-white/60 leading-relaxed font-sans max-w-2xl mx-auto">
            Last updated: December 2026. Please read these terms carefully before starting a project or submitting inquiries with Webnox Studios.
          </p>
        </div>

        {/* Quick Table of Contents */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-6 md:p-8 space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
            Navigation Index
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm font-sans">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-white/70 hover:text-white hover:underline transition-colors duration-200"
              >
                {section.title}
              </a>
            ))}
          </div>
        </div>

        {/* Terms Sections */}
        <div className="space-y-8">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <div
                key={section.id}
                id={section.id}
                className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 space-y-4 transition-all duration-300 hover:border-white/20"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-(family-name:--font-heading) text-2xl text-white">
                    {section.title}
                  </h2>
                </div>
                <p className="text-sm text-white/70 leading-relaxed font-sans pt-1">
                  {section.content}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footnote card */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 text-center space-y-3">
          <p className="text-xs text-white/50 font-mono">
            Questions regarding our legal terms?
          </p>
          <p className="text-sm text-white/80 font-sans">
            Contact us directly at Webnox Studios for custom agreements, enterprise SLAs, or privacy inquiries.
          </p>
        </div>
      </div>
    </div>
  );
}
