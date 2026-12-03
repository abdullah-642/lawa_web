import { WHATSAPP } from "@/lib/site";

/**
 * The free-consultation handoff. It carries the page it was pressed on, so
 * the team opens the chat already knowing which service is being asked about.
 * No price, no duration, nothing promised: it only opens the conversation.
 */
export function ConsultCta({
  subject,
  label = "استشارة مجانية",
  size = "lg",
}: {
  subject: string;
  label?: string;
  size?: "lg" | "md";
}) {
  const text = `أرغب باستشارة مجانية بخصوص: ${subject}`;
  return (
    <a
      className={"btn btn-accent" + (size === "lg" ? " btn-lg" : "")}
      href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener"
    >
      <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91a9.85 9.85 0 0 0-9.91-9.93Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.26-4.38c0-4.54 3.69-8.23 8.24-8.23a8.18 8.18 0 0 1 8.22 8.24c0 4.54-3.69 8.23-8.23 8.23Z" />
      </svg>
      {label}
    </a>
  );
}
