import { Results } from "@/components/results";
import { SearchBar } from "@/components/search-bar";
import { SiteShell } from "@/components/site-shell";
import { readStay, type Query } from "@/lib/catalog";
import "../results.css";

export const metadata = { title: "Hotel search results" };

export default async function ResultsPage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const query = await searchParams;
  const stay = readStay(query);
  return (
    <SiteShell subscribe="inline">
      <SearchBar stay={stay} />
      <Results stay={stay} query={query} />
    </SiteShell>
  );
}
