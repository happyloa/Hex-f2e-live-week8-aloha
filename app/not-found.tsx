import { Placeholder } from "@/components/placeholder";
import { SiteShell } from "@/components/site-shell";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <Placeholder
        title="Page not found"
        text="The address may be mistyped, or the page may have moved."
        links={[
          { href: "/results", label: "Find hotels" },
          { href: "/", label: "Back to homepage" },
        ]}
      />
    </SiteShell>
  );
}
