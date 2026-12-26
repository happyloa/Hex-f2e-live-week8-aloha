/** Short page with one message. The last link is the main one */
export function Placeholder({
  title,
  text,
  links,
}: {
  title: string;
  text: string;
  links: { href: string; label: string }[];
}) {
  return (
    <section className="site-container placeholder">
      <h1>{title}</h1>
      <p>{text}</p>
      <div>
        {links.map(({ href, label }, index) => (
          <a
            key={href}
            className={
              "button" + (index < links.length - 1 ? " button-outline" : "")
            }
            href={href}
          >
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}
