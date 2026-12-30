import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { emailHref, site, whatsappMessageHref } from "@/data/site";
import { SITE_UPDATED } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "The terms governing use of theras.in, enquiries sent to The RAS, intellectual property, third-party links, and limitations of liability.",
  path: "/terms",
});

const updated = formatDate(SITE_UPDATED);

const sections: LegalSection[] = [
  {
    id: "about-these-terms",
    title: "1. About these terms",
    content: (
      <>
        <p>
          These terms govern your use of the website at{" "}
          <a href={site.url} target="_blank" rel="noreferrer noopener">
            theras.in
          </a>{" "}
          operated by The RAS. By using the site, you agree to these terms. If
          you do not agree, please do not use the site.
        </p>
        <p>
          <span className="legal-flag">
            [CONFIRM: registered legal entity name, registered address, and
            whether separate terms apply to any products or subscriptions]
          </span>
        </p>
      </>
    ),
  },
  {
    id: "use-of-the-website",
    title: "2. Use of the website",
    content: (
      <>
        <p>You may use this website for lawful purposes only. You must not:</p>
        <ul>
          <li>
            Attempt to gain unauthorised access to the site, its servers, or any
            connected systems.
          </li>
          <li>
            Use automated tools to scrape, copy, or overload the site in a way
            that interferes with its operation.
          </li>
          <li>
            Upload or transmit malicious code, spam, or content that is unlawful
            or harmful.
          </li>
          <li>
            Misrepresent your identity or affiliation when contacting us.
          </li>
          <li>
            Use the site in any way that infringes the rights of The RAS or any
            third party.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "information-and-services",
    title: "3. Information and services",
    content: (
      <>
        <p>
          The content on this website describes the services The RAS offers and
          how we usually work. It is general information, not a binding offer.
          Specific deliverables, pricing, timelines, and payment terms are set
          out only in a written proposal or signed agreement.
        </p>
        <p>
          Portfolio items marked as concepts are self-initiated capability
          demonstrations, not paid client projects. We do not present them as
          client work and do not attribute client results to them.
        </p>
        <p>
          We may update, revise, or remove content at any time. We try to keep
          information accurate, but the site may contain errors or omissions.
          If something is material to your decision, confirm it with us directly.
        </p>
      </>
    ),
  },
  {
    id: "enquiries",
    title: "4. Enquiries and communications",
    content: (
      <>
        <p>
          Sending an enquiry does not create a client relationship or a contract
          between you and The RAS. We may accept or decline an enquiry at our
          discretion. A contract is formed only when both sides agree to a
          written scope and any required deposit or formalities.
        </p>
        <p>
          While this website is in preview, the contact form is a front-end
          demonstration and submissions may not reach us. For a reliable reply,
          email{" "}
          <a
              href={emailHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.email}
            </a> or message us on
          WhatsApp.
        </p>
        <p>
          Do not send confidential information or sensitive documents before we
          have agreed how it will be handled. If you need a non-disclosure
          agreement, ask us before sharing.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "5. Intellectual property",
    content: (
      <>
        <p>
          The website, its design, layout, code, copy, graphics, and brand
          elements are owned by The RAS or used with permission. You may view
          and share links to the site for personal or business evaluation. You
          may not copy, reproduce, republish, sell, or create derivative works
          from the site content without our prior written permission.
        </p>
        <p>
          Concept projects and portfolio visuals are our own work. Third-party
          names, logos, and trademarks mentioned on the site belong to their
          respective owners and are used for identification only.
        </p>
        <p>
          Ownership of deliverables for a client project is governed by the
          applicable proposal or agreement, which prevails over these website
          terms.
        </p>
      </>
    ),
  },
  {
    id: "client-projects",
    title: "6. Client projects",
    content: (
      <>
        <p>
          If you engage The RAS for a project, the specific scope, deliverables,
          timeline, fees, revisions, support, confidentiality, and intellectual
          property terms will be set out in a separate proposal or agreement.
          That document governs the project if it conflicts with these terms.
        </p>
        <p>
          <span className="legal-flag">
            [CONFIRM standard client contract terms before linking or
            referencing them here]
          </span>
        </p>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "7. Third-party links and services",
    content: (
      <p>
        The site contains links to third-party services such as WhatsApp,
        LinkedIn, Instagram, and YouTube. We do not control those services and
        are not responsible for their content, availability, or privacy
        practices. Use them at your own discretion and review their terms.
      </p>
    ),
  },
  {
    id: "disclaimers",
    title: "8. Disclaimers",
    content: (
      <>
        <p>
          The website is provided “as is” and “as available”. To the extent
          permitted by law, we make no warranty that the site will be
          uninterrupted, error-free, secure, or free of viruses, or that any
          information on it is complete or current.
        </p>
        <p>
          We do not guarantee specific search rankings, traffic, lead volumes,
          revenue, or other business outcomes. Any examples, concept builds, or
          descriptions of approach are illustrative, not promises of results.
        </p>
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "9. Limitation of liability",
    content: (
      <>
        <p>
          Nothing in these terms excludes or limits liability that cannot be
          excluded or limited under applicable law, including liability for
          fraud or for death or personal injury caused by negligence.
        </p>
        <p>
          To the extent permitted by law, The RAS is not liable for indirect,
          incidental, special, or consequential losses, or for loss of profit,
          revenue, data, or business opportunity, arising from your use of or
          inability to use this website.
        </p>
        <p>
          <span className="legal-flag">
            [CONFIRM any liability cap with a legal adviser]
          </span>
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    title: "10. Privacy",
    content: (
      <p>
        Our handling of personal information is described in the{" "}
        <a href="/privacy-policy">privacy policy</a>, which forms part of these
        terms.
      </p>
    ),
  },
  {
    id: "changes",
    title: "11. Changes to these terms",
    content: (
      <p>
        We may update these terms from time to time. The current version is the
        one published on this page, and the “last updated” date will be revised
        when changes are made. Continued use of the site after an update means
        you accept the revised terms.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "12. Governing law and jurisdiction",
    content: (
      <>
        <p>
          These terms are governed by the laws of India. Subject to any
          mandatory rights you may have, disputes relating to the website are
          subject to the exclusive jurisdiction of the courts at Mumbai,
          Maharashtra.
        </p>
        <p>
          <span className="legal-flag">
            [CONFIRM governing law, jurisdiction, and any dispute-resolution
            process with a legal adviser]
          </span>
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "13. Contact",
    content: (
      <>
        <p>Questions about these terms can be sent to:</p>
        <ul>
          <li>
            Email: <a
              href={emailHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.email}
            </a>
          </li>
          <li>
            WhatsApp / phone:{" "}
            <a
              href={whatsappMessageHref}
              target="_blank"
              rel="noreferrer noopener"
            >
              {site.phoneDisplay}
            </a>
          </li>
          <li>Location: {site.location}</li>
        </ul>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="The ground rules for using this website, sending an enquiry, and understanding what our published information does — and does not — represent."
      updated={updated}
      sections={sections}
    />
  );
}
