import { Link } from "react-router-dom";
import { buildMailtoUrl, buildWhatsAppUrl, links, profile, type L10n } from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { ExternalLinkIcon, MailIcon } from "../primitives/Icons";
import { MirrorButton, MirrorLink } from "../primitives/MirrorButton";
import { SectionHeading } from "../primitives/SectionHeading";

const labels: Record<
  "title" | "subtitle" | "email" | "linkedin" | "whatsapp" | "cvView",
  L10n
> = {
  title: { fr: "Contact", en: "Contact" },
  subtitle: {
    fr: "Vous pouvez me joindre directement sur LinkedIn, par e-mail ou sur WhatsApp.",
    en: "Reach out directly on LinkedIn, by email, or on WhatsApp.",
  },
  email: { fr: "Envoyer un e-mail", en: "Send an email" },
  linkedin: { fr: "LinkedIn", en: "LinkedIn" },
  whatsapp: { fr: "WhatsApp", en: "WhatsApp" },
  cvView: { fr: "Voir le CV", en: "View CV" },
};

/** Direct contact section using mirror buttons on primary actions only. */
export function ContactSection() {
  const locale = usePortfolioStore((s) => s.locale);

  const handleEmailClick = () => {
    window.location.href = buildMailtoUrl(locale);
  };

  return (
    <section
      id="contact"
      className="border-t pt-14 pb-[max(3.5rem,env(safe-area-inset-bottom))] sm:pt-20 sm:pb-24 lg:pt-24"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--panel)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          title={labels.title[locale]}
          subtitle={labels.subtitle[locale]}
        />

        <div className="flex flex-wrap gap-3 sm:gap-4">
          <MirrorLink href={links.linkedinUrl} external>
            {labels.linkedin[locale]}
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </MirrorLink>

          <MirrorButton onClick={handleEmailClick}>
            <MailIcon className="h-4 w-4" />
            {labels.email[locale]}
          </MirrorButton>

          <MirrorLink href={buildWhatsAppUrl(locale)} external>
            {labels.whatsapp[locale]}
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </MirrorLink>

          <Link
            to={`/cv?lang=${locale}`}
            className="btn-mirror text-sm font-medium"
          >
            {labels.cvView[locale]}
          </Link>
        </div>

        <footer
          className="mt-12 border-t pt-6 font-mono text-[0.8125rem] sm:mt-20 sm:pt-8"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
        >
          <span>
            © {profile.fullName}, {new Date().getFullYear()}
          </span>
        </footer>
      </div>
    </section>
  );
}
