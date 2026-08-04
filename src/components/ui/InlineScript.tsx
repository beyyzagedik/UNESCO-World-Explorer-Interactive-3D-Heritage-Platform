"use client";

/**
 * Renders a script that runs while the browser parses the HTML — before first
 * paint, and before React is involved at all.
 *
 * React warns when a component renders an *executable* script tag, because
 * scripts inserted through DOM updates never run. The documented fix is to emit
 * `text/javascript` during server rendering (where it lands in the streamed
 * HTML and does execute) and inert `text/plain` on the client, with
 * `suppressHydrationWarning` absorbing the type mismatch.
 *
 * This must be a Client Component for that to work. Used from a Server
 * Component, `typeof window` is always evaluated on the server, the type is
 * fixed at `text/javascript`, and React warns every time a client navigation
 * re-inserts the element.
 */
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
