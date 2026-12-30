import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { emailHref, site, whatsappMessageHref } from "@/data/site";
import { SITE_UPDATED } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How The RAS collects, uses, and protects information submitted through theras.in, including contact enquiries and communications.",
  path: "/privacy-policy",
});

const updated = formatDate(SITE_UPDATED);

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "1. Who we are",
    content: (
      <>
        <p>
          The RAS is a web design, development, and AI automation studio based
          in Mumbai, India. In this policy, “The RAS”, “we”, “us”, and “our”
          refer to the studio operating this website. “You” refers to anyone who
          visits the site or contacts us.
        </p>
        <p>
          <span className="legal-flag">
            [CONFIRM: registered legal entity name and registered business
            address]
          </span>{" "}
          — these details should be added before the policy is published.
        </p>
        <p>
          For privacy questions or requests, contact us at{" "}
          <a
              href={emailHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.email}
            </a>.
        </p>
      </>
    ),
  },
  {
    id: "scope",
    title: "2. Scope of this policy",
    content: (
      <>
        <p>
          This policy explains how we handle personal information collected
          through{" "}
          <a href={site.url} target="_blank" rel="noreferrer noopener">
            theras.in
          </a>{" "}
          and through direct enquiries by email or WhatsApp. It does not apply
          to third-party websites, platforms, or tools that we link to, which
          have their own privacy policies.
        </p>
        <p>
          This is a draft prepared for company and legal review. It describes
          the current build of the website as accurately as possible; items
          marked <span className="legal-flag">[CONFIRM]</span> require
          verification.
        </p>
      </>
    ),
  },
  {
    id: "information-you-provide",
    title: "3. Information you provide",
    content: (
      <>
        <p>When you send an enquiry through the contact form, you provide:</p>
        <ul>
          <li>Your full name.</li>
          <li>Your email address.</li>
          <li>Your phone number, if you choose to share it.</li>
          <li>Your company name, if you choose to share it.</li>
          <li>The service and budget range you select.</li>
          <li>A description of your project.</li>
          <li>Your preferred contact method.</li>
          <li>Your confirmation that you agree to this policy.</li>
        </ul>
        <p>
          If you email us or message us on WhatsApp, we receive the information
          you include in that message, such as your name, contact details, and
          the content of the conversation.
        </p>
        <p>
          Please do not send passwords, payment card details, government
          identification numbers, or other sensitive personal information
          through the enquiry form. If we need sensitive documents for a project,
          we will agree a secure method first.
        </p>
      </>
    ),
  },
  {
    id: "information-collected-automatically",
    title: "4. Information collected automatically",
    content: (
      <>
        <p>
          Like most websites, the hosting environment may record basic technical
          information when you visit, such as your IP address, browser type,
          referring page, and the pages requested. This is used for security,
          reliability, and understanding aggregate traffic.
        </p>
        <p>
          The site stores your light or dark theme preference in your browser’s
          local storage. It is not sent to us.
        </p>
        <p>
          This preview build does not currently include Google Analytics or
          advertising trackers. If analytics are added, we will update this
          policy and, where required, ask for consent before analytics cookies
          are set.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "5. How we use information",
    content: (
      <>
        <p>We use the information you provide to:</p>
        <ul>
          <li>Respond to your enquiry and answer your questions.</li>
          <li>Understand your requirements and prepare a scope or proposal.</li>
          <li>Communicate about a project, including calls and written updates.</li>
          <li>Deliver and support services that we have agreed to provide.</li>
          <li>Keep appropriate business records and comply with legal obligations.</li>
          <li>Prevent spam, abuse, and unauthorised access to our systems.</li>
          <li>Improve the clarity and usefulness of our website.</li>
        </ul>
        <p>
          We do not sell your personal information, and we do not add you to a
          marketing newsletter just because you sent an enquiry.
        </p>
      </>
    ),
  },
  {
    id: "legal-bases",
    title: "6. Legal bases for processing",
    content: (
      <>
        <p>
          Where data protection laws require a legal basis, we rely on one or
          more of the following:
        </p>
        <ul>
          <li>
            <strong>Consent</strong> — when you submit an enquiry or ask us to
            contact you.
          </li>
          <li>
            <strong>Legitimate interests</strong> — responding to business
            enquiries, securing the site, and improving our services, where
            those interests are not overridden by your rights.
          </li>
          <li>
            <strong>Contract</strong> — when processing is necessary to deliver
            services you have engaged us for.
          </li>
          <li>
            <strong>Legal obligation</strong> — when we must retain or disclose
            information to comply with the law.
          </li>
        </ul>
        <p>
          <span className="legal-flag">
            [CONFIRM with legal adviser which bases apply to your business and
            markets]
          </span>
        </p>
      </>
    ),
  },
  {
    id: "cookies-and-storage",
    title: "7. Cookies and local storage",
    content: (
      <>
        <p>
          This site uses local storage to remember your theme preference. It
          does not use advertising or cross-site tracking cookies in the current
          build.
        </p>
        <p>
          Our hosting provider may use strictly necessary cookies or similar
          technology to operate and secure the site. If we add analytics,
          embedded scheduling, or other third-party tools, this section will be
          updated and any required consent mechanism will be provided before
          those tools are enabled.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "8. When information is shared",
    content: (
      <>
        <p>
          We share personal information only where necessary and with
          appropriate safeguards. This may include:
        </p>
        <ul>
          <li>
            <strong>Hosting and infrastructure providers</strong> that serve
            this website (currently Vercel).
          </li>
          <li>
            <strong>Email and communication providers</strong> used to receive
            and reply to enquiries.
          </li>
          <li>
            <strong>WhatsApp / Meta</strong> when you choose to contact us
            through WhatsApp, subject to their own terms and privacy policy.
          </li>
          <li>
            <strong>Booking, CRM, or automation tools</strong> if they are
            connected to handle your enquiry or schedule a call.
          </li>
          <li>
            <strong>Professional advisers</strong> such as accountants or
            lawyers, where necessary.
          </li>
          <li>
            <strong>Authorities or other parties</strong> where required by law
            or to protect our legal rights.
          </li>
          <li>
            <strong>A successor business</strong> in connection with a merger,
            acquisition, or transfer of assets, with continued protection of the
            information.
          </li>
        </ul>
        <p>
          <span className="legal-flag">
            [CONFIRM the final list of processors and whether data processing
            agreements are in place]
          </span>
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "9. How long we keep information",
    content: (
      <>
        <p>
          We keep enquiry information only for as long as needed for the purpose
          it was collected: to respond, to manage an active project, to maintain
          reasonable business records, and to meet legal obligations. When
          information is no longer needed, we delete it or anonymise it.
        </p>
        <p>
          <span className="legal-flag">
            [CONFIRM retention period — for example, 24 months for unsuccessful
            enquiries and the duration of the client relationship plus any
            statutory period for project records]
          </span>
        </p>
      </>
    ),
  },
  {
    id: "international-transfers",
    title: "10. International transfers",
    content: (
      <>
        <p>
          We are based in India and work with clients internationally. Our
          service providers may process information in countries other than
          yours. Where required, we take reasonable steps to ensure appropriate
          safeguards are in place for those transfers.
        </p>
        <p>
          <span className="legal-flag">
            [CONFIRM the provider locations and transfer safeguards with your
            legal adviser]
          </span>
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "11. Your rights",
    content: (
      <>
        <p>
          Depending on where you live, you may have the right to access,
          correct, delete, restrict, or object to the processing of your
          personal information, to withdraw consent, or to request a portable
          copy of the information you provided. You may also have the right to
          complain to a data protection authority.
        </p>
        <p>
          To make a request, email{" "}
          <a
              href={emailHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.email}
            </a>. We may need to
          verify your identity before responding. We aim to respond within the
          time required by applicable law.
        </p>
        <p>
          <span className="legal-flag">
            [CONFIRM which rights apply under the Indian DPDP Act and any other
            markets you serve, and the response timeline you will commit to]
          </span>
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "12. Security",
    content: (
      <>
        <p>
          We use reasonable technical and organisational measures to protect
          information, including HTTPS on the website, access controls on the
          accounts and tools we use, and limiting access to those who need it.
          No method of transmission or storage is completely secure, so we
          cannot guarantee absolute security.
        </p>
        <p>
          If you believe your information has been compromised, contact us
          immediately at <a
              href={emailHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.email}
            </a>.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "13. Children",
    content: (
      <p>
        This website is intended for businesses and adults. It is not directed
        at children, and we do not knowingly collect personal information from
        children. If you believe a child has provided information to us, please
        contact us so we can delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "14. Changes to this policy",
    content: (
      <p>
        We may update this policy as the website, our tools, or the law change.
        The version on this page is the current one, and the “last updated” date
        will be revised when we make material changes. Where appropriate, we
        will provide a more prominent notice.
      </p>
    ),
  },
  {
    id: "contact",
    title: "15. Contact",
    content: (
      <>
        <p>For any question about this policy or your information:</p>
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

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="What information The RAS collects, why we collect it, how it is protected, and the choices available to you."
      updated={updated}
      sections={sections}
    />
  );
}
