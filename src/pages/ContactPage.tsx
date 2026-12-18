import ContactSpotlightRoom from "@/components/sections/contact/ContactSpotlightRoom";
import SeoHead from "@/components/seo/SeoHead";

export default function ContactPage() {
  return (
    <div className="pt-16">
      <SeoHead
        title="Contact Us | Webnox Studios - Start Your Project"
        description="Get in touch with Webnox Studios. Tell us about your project and receive a custom proposal within one business day."
      />
      <ContactSpotlightRoom
        label="Contact Us"
        title="Start a Project"
        description="Tell us about the site you want people to fall into. We reply within one working day."
        email=""
        cta={{
          text: "Start a project",
          href: ""
        }}
        roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
        roomAlt="A dark concrete studio, an iMac on a lit steel desk in the middle of the room"
      />
    </div>
  );
}
