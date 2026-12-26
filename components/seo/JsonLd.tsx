import type { JsonLd } from "@/lib/schema";

export default function JsonLd({
  data,
  id,
}: {
  data: JsonLd | JsonLd[];
  id?: string;
}) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Data can hold text from the address bar: «<» must not be able to close this script.
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
