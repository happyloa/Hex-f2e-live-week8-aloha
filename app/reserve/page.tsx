import { Checkout } from "@/components/checkout";
import { SiteShell } from "@/components/site-shell";
import { readStay, type Query } from "@/lib/catalog";
import { reservation } from "@/lib/hotels";
import "../account.css";

export const metadata = {
  title: "Reservation details",
  description: "Check your room and price, then enter your details to reserve.",
};

export default async function ReservePage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const query = await searchParams;
  const stay = readStay(query);
  return (
    <SiteShell compact>
      <Checkout
        stay={stay}
        booking={reservation(stay, query)}
        edit={query.edit === "1"}
      />
    </SiteShell>
  );
}
