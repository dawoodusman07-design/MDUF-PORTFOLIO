/* Structured data blocks, one <script type="application/ld+json"> each. "<" is escaped so no string can close the script. */
export function JsonLd({ data }: { data: object[] }) {
  return (
    <>
      {data.map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj).replace(/</g, "\\u003c") }} />
      ))}
    </>
  );
}
