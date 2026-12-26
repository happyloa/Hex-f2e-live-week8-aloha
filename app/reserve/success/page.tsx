import { Confirmation } from "@/components/checkout";
import { Placeholder } from "@/components/placeholder";
import { SiteShell } from "@/components/site-shell";
import { readStay, type Query } from "@/lib/catalog";
import { hotelBySlug, reservation } from "@/lib/hotels";
import "../../account.css";

export const metadata = {
  title: "Your reservation",
  description: "Guest, room and dates of your ALOHA reservation.",
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const query = await searchParams;
  const stay = readStay(query);
  const example = query.example === "1";
  const empty = (
    <Placeholder
      title="No reservation yet"
      text="Choose a hotel and a room first. Your confirmation will show up here."
      links={[
        { href: "/", label: "Homepage" },
        { href: "/results", label: "Find hotels" },
      ]}
    />
  );
  return (
    <SiteShell compact>
      {example || hotelBySlug(query.hotel) ? (
        <Confirmation
          stay={stay}
          booking={reservation(stay, query)}
          example={example}
          empty={empty}
        />
      ) : (
        empty
      )}
    </SiteShell>
  );
}
