import { ContactForm } from "@/components/contact/contact-form";
import { getProfile } from "@/lib/content";

export default function ContactPage() {
  const profile = getProfile();

  return (
    <div className="container">
      <h1 className="text-5xl italic tracking-tight text-white">Contact</h1>
      <p className="mt-3 text-white/70">
        For collaborations or project inquiries, email{" "}
        <a href={`mailto:${profile.email}`} className="border-b border-white/35 hover:border-white/70">
          {profile.email}
        </a>{" "}
        or use the form below.
      </p>
      <ContactForm />
    </div>
  );
}
