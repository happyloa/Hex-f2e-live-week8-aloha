import { Results } from "@/components/results";
import { SearchBar } from "@/components/search-bar";
import { SiteShell } from "@/components/site-shell";
import { locationLabel, readStay, type Query } from "@/lib/catalog";
import "../results.css";

type Props = { searchParams: Promise<Query> };

export async function generateMetadata({ searchParams }: Props) {
  const { destination } = readStay(await searchParams);
  return {
    title: "Hotels in " + destination,
    description:
      "Compare hotels in " +
      locationLabel(destination) +
      " by price, rating and distance to the city center.",
  };
}

export default async function ResultsPage({ searchParams }: Props) {
  const query = await searchParams;
  const stay = readStay(query);
  return (
    <SiteShell subscribe="inline">
      <SearchBar stay={stay} />
      <Results stay={stay} query={query} />
    </SiteShell>
  );
}
