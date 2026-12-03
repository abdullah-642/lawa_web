export function JsonLd({ blocks }: { blocks: string[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <script
          key={i}
          type="application/ld+json"
          // the page's own structured data, carried across unchanged
          dangerouslySetInnerHTML={{ __html: b }}
        />
      ))}
    </>
  );
}
