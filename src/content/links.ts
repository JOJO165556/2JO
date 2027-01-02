import type { LinksContent } from "./schema";

export const links: LinksContent = {
  portfolioUrl: "https://2jo.yjh-dev.workers.dev",
  linkedinUrl: "https://www.linkedin.com/in/josue-hounkpati/",
  githubUrl: "https://github.com/JOJO165556",
  credlyUrl: "https://www.credly.com/users/josue-hounkpati",
  unodcVerificationUrl: "https://elearningunodc.org/admin/tool/certificate/index.php?code=4307239404YH",
  emailParts: {
    user: "hounkpatijosue2020",
    domain: "gmail.com",
  },
  emailSubject: {
    fr: "Contact depuis votre portfolio",
    en: "Inquiry from your portfolio",
  },
  whatsappNumber: "22893983806",
  whatsappMessage: {
    fr: "Bonjour Josué, j'ai vu votre portfolio et j'aimerais échanger avec vous au sujet d'une opportunité.",
    en: "Hello Josué, I came across your portfolio and would like to connect regarding an opportunity.",
  },
  cvPdf: {
    fr: "/cv-fr.pdf",
    en: "/cv-en.pdf",
  },
};

/** Builds the mailto URI dynamically on click. */
export function buildMailtoUrl(locale: "fr" | "en"): string {
  const address = `${links.emailParts.user}@${links.emailParts.domain}`;
  const subject = encodeURIComponent(links.emailSubject[locale]);
  return `mailto:${address}?subject=${subject}`;
}

/** Builds the WhatsApp URI with an encoded localized greeting. */
export function buildWhatsAppUrl(locale: "fr" | "en"): string {
  const text = encodeURIComponent(links.whatsappMessage[locale]);
  return `https://wa.me/${links.whatsappNumber}?text=${text}`;
}
