import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";

export const metadata: Metadata = {
  title: "Journal",
  description: "The Felt Need journal: essays on two columns, BOTH_LINES, and leaving a line open.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Journal"
        title="Notes about the desk"
        lede="Published writing from the people who keep Felt Need. Drafts stay in the office."
      />
      <div className="stack">
        {posts.map((post) => (
          <article className="chalk" key={post.id}>
            <p className="kicker">{formatStamp(post.publishedAt)} · {post.authorName}</p>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
