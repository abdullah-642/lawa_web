/** Renders the inline markup the extractor kept (strong/em/a/bdi) and nothing else.
    The source is this project's own pages, never visitor input. */
export function Rich({ html, as: Tag = "p", className }: { html: string; as?: "p" | "div" | "li" | "span" | "dd"; className?: string }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
