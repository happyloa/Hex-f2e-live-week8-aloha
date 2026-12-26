import { FaqList, LegalLayout } from "@/components/legal";
import { faqGroups } from "@/lib/legal";
import "../legal.css";

export const metadata = {
  title: "FAQs",
  description:
    "Answers about booking a room, prices, changes and logging in to ALOHA.",
};

export default function FaqsPage() {
  return (
    <LegalLayout
      slug="faqs"
      lead="Answers about booking, prices, changes and logging in."
      anchors={faqGroups.map(({ id, title }) => ({ id, title }))}
    >
      <FaqList />
    </LegalLayout>
  );
}
