/**
 * Разметка schema.org для поисковиков (рекомендация Next.js, guides/json-ld).
 * `<` экранируется, чтобы текст из JSON не мог закрыть тег `<script>`.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
