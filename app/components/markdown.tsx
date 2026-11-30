import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";
import CaseStudyHeader from "@/app/components/case-study/header";
import {
  markdownComponents,
  rehypeCallouts,
  rehypeProblemSolution,
} from "@/app/components/case-study/markdown-components";

interface WriteupProps {
  directory: string;
  slug: string;
  caseStudy?: boolean;
}

const WORDS_PER_MINUTE = 230;

function readTime(markdown: string) {
  const words = markdown
    .replace(/```[\s\S]*?```/g, "") // code blocks
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "") // images
    .split(/\s+/)
    .filter((w) => /\w/.test(w)).length;
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min`;
}

export default async function Writeup({ directory, slug, caseStudy }: WriteupProps) {
  "use cache";

  // Statically scope the path to content/ so the build doesn't trace the whole project.
  const section = directory.replace(/^content\//, "");
  const filePath = path.join(process.cwd(), "content", section, slug, "writeup.md");

  let file: string;
  try {
    file = await readFile(filePath, "utf8");
  } catch {
    notFound();
  }

  const { data, content } = matter(file);

  // Silk writeups render lists as plain text: no bullets, numbers or indent.
  const listReset =
    section === "silk"
      ? " prose-ul:list-none prose-ol:list-none prose-ul:pl-0 prose-ol:pl-0 prose-li:pl-0 prose-li:my-0"
      : "";

  return (
    <div className="flex min-h-0 flex-1 flex-row items-stretch gap-8 overflow-hidden">
      <article className={`scroll-smooth prose prose-neutral min-h-0 min-w-0 flex-1 max-w-none overflow-y-auto pb-10 text-black font-['Helvetica',Arial,sans-serif] prose-headings:text-black prose-h1:mt-8 prose-h2:mt-7 prose-h2:mb-3 prose-h3:mt-5 prose-h3:mb-2 prose-h4:mt-4 prose-h4:mb-2 prose-p:text-black prose-strong:text-black prose-a:text-black [scrollbar-width:none] [&::-webkit-scrollbar]:hidden${listReset}`}>
        <CaseStudyHeader data={data} readTime={caseStudy ? readTime(content) : undefined} />

        <ReactMarkdown
          rehypePlugins={[rehypeCallouts, rehypeProblemSolution]}
          components={markdownComponents(`/${section}/${slug}`)}
        >
          {content}
        </ReactMarkdown>
      </article>
    </div>
  );
}
