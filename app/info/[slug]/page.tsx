import { notFound } from "next/navigation";
import { Placeholder } from "@/components/placeholder";
import { SiteShell } from "@/components/site-shell";

const home = { href: "/", label: "Back to homepage" };
const bookings = { href: "/member", label: "Back to my bookings" };

/** Pages that the design links to but does not show */
const pages = new Map([
  [
    "sign-up",
    {
      title: "Sign up",
      text: "This demo does not create accounts. The login form accepts any email and password, and opens a sample member page.",
      links: [home, { href: "/login", label: "Go to login" }],
    },
  ],
  [
    "language",
    {
      title: "Language",
      text: "ALOHA is only available in English for now.",
      links: [home],
    },
  ],
  [
    "currency",
    {
      title: "Currency",
      text: "All prices are shown in New Taiwan dollars (TWD) for now.",
      links: [home],
    },
  ],
  [
    "edit-profile",
    {
      title: "Edit profile",
      text: "This profile belongs to a sample guest, so it cannot be edited.",
      links: [bookings],
    },
  ],
  [
    "add-payment",
    {
      title: "Add payment method",
      text: "This demo does not take payments, so no card can be added. You would pay the hotel at your stay.",
      links: [bookings],
    },
  ],
  [
    "wow-life-booking",
    {
      title: "WOW Life Hotel reservation",
      text: "Standard Double Room for 2 adults, 8 to 15 September 2020. The total of TWD 13,084 includes taxes and charges, and is paid at the hotel.",
      links: [
        { href: "/hotel/wow-life-hotel", label: "See the hotel" },
        bookings,
      ],
    },
  ],
]);

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const page = pages.get((await params).slug);
  return page
    ? {
        title: page.title,
        description: page.text,
        robots: { index: false, follow: true },
      }
    : { title: "Page not found" };
}

export default async function PlaceholderPage({ params }: Props) {
  const page = pages.get((await params).slug);
  if (!page) notFound();
  return (
    <SiteShell member={page.links.includes(bookings)}>
      <Placeholder {...page} />
    </SiteShell>
  );
}
