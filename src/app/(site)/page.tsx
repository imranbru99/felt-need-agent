import Link from "next/link";
import { PageIntro, TwoLines } from "@/components/bits";
import { prisma } from "@/lib/db";
import { BOTH_FILLED, LINE_OPEN } from "@/lib/lines";

export default async function HomePage() {
  const [quotes, posts] = await Promise.all([
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 3 }),
    prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 2,
      select: { slug: true, title: true, excerpt: true },
    }),
  ]);

  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <p className="kicker">Two columns</p>
          <h1>Rose for what you felt. Slate for what you need.</h1>
          <p className="lede">
            Felt Need is a private desk with two lines and no third voice. When both lines have words after trimming,
            BOTH_LINES files “{BOTH_FILLED}” When either line is empty, it files “{LINE_OPEN}”
          </p>
          <div className="actions">
            <Link className="btn" href="/register">
              Open a desk
            </Link>
            <Link className="btn btn-slate" href="/how-it-works">
              See the rule
            </Link>
          </div>
        </div>
        <TwoLines felt="I felt unheard at dinner." need="I need ten quiet minutes after work." />
      </section>
      <section className="grid-3" style={{ marginTop: "2rem" }}>
        <article className="card">
          <h2>Left column</h2>
          <p>The rose side is labeled I felt. You write it. A blank line stays blank. Spaces do not count as words.</p>
        </article>
        <article className="card">
          <h2>Right column</h2>
          <p>The slate side is labeled I need. You write it. The desk never fills this line with a phrase of its own.</p>
        </article>
        <article className="card">
          <h2>One sentence</h2>
          <p>BOTH_LINES looks only at whether both lines are non-empty after trimming. That is the whole filing rule.</p>
        </article>
      </section>
      <section style={{ marginTop: "2.2rem" }}>
        <h2>From people who keep the columns</h2>
        <div className="grid-3">
          {quotes.map((quote) => (
            <blockquote className="chalk" key={quote.id}>
              <p className="quote">{quote.quote}</p>
              <p className="muted">
                {quote.name}, {quote.role}
              </p>
            </blockquote>
          ))}
        </div>
      </section>
      <section style={{ marginTop: "2.2rem" }}>
        <PageIntro kicker="Journal" title="Recent notes from the public journal" />
        <div className="stack">
          {posts.map((post) => (
            <article className="chalk" key={post.slug}>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
