import ContactSpotlightRoom from "@/components/sections/contact/ContactSpotlightRoom";

export default function ContactPage() {
  return (
    <div className="pt-16">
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
