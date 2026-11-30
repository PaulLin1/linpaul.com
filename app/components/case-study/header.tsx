// Title block for a writeup: title, optional tagline, and a meta row with
// `tools` (frontmatter, string or list) and an estimated read time.

export default function CaseStudyHeader({
  data,
  readTime,
}: {
  data: Record<string, unknown>;
  readTime?: string;
}) {
  const tagline = typeof data.tagline === 'string' ? data.tagline : undefined;
  const tools = Array.isArray(data.tools)
    ? data.tools.join(', ')
    : data.tools
      ? String(data.tools)
      : '';
  const demo = typeof data.demo === 'string' ? data.demo : undefined;

  const meta = [
    ...(tools ? [{ key: 'tools', text: tools }] : []),
    ...(readTime ? [{ key: 'read time', text: readTime }] : []),
    ...(demo ? [{ key: 'demo', text: demo }] : []),
  ];

  return (
    <header className="not-prose mb-8">
      <h1 className="m-0 text-4xl font-light text-black">{String(data.title ?? '')}</h1>
      {tagline && <p className="mt-2 mb-0 text-lg text-neutral-500">{tagline}</p>}
      {meta.length > 0 && (
        <dl className="mt-5 mb-0 flex flex-wrap gap-x-8 gap-y-2 border-t border-neutral-200 pt-3 text-sm">
          {meta.map(({ key, text }) => (
            <div key={key}>
              <dt className="text-xs uppercase tracking-widest text-neutral-400">{key}</dt>
              <dd className="m-0 text-black">
                {key === 'demo' ? (
                  <a
                    href={text}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-neutral-500 transition-colors"
                  >
                   {text}
                  </a>
                ) : (
                  text
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  );
}
