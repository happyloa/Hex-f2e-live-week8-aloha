import { LegalLayout, LegalSections } from "@/components/legal";
import { legalUpdated, privacySections } from "@/lib/legal";
import "../legal.css";

export const metadata = {
  title: "Privacy policy",
  description:
    "What the ALOHA demo asks for, where it is kept and who can see it.",
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      slug="privacy-policy"
      lead={"Last updated " + legalUpdated}
      anchors={privacySections}
    >
      <LegalSections sections={privacySections} />
    </LegalLayout>
  );
}
