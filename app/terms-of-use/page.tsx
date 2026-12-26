import { LegalLayout, LegalSections } from "@/components/legal";
import { legalUpdated, termsSections } from "@/lib/legal";
import "../legal.css";

export const metadata = {
  title: "Terms of use",
  description:
    "What applies when you use the ALOHA booking demo, and what the site does not do.",
};

export default function TermsPage() {
  return (
    <LegalLayout
      slug="terms-of-use"
      lead={"Last updated " + legalUpdated}
      anchors={termsSections}
    >
      <LegalSections sections={termsSections} />
    </LegalLayout>
  );
}
