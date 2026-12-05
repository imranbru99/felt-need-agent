import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro, Prose } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findFirst({ where: { slug, published: true } });
  if (!post) return { title: "Journal" };
  return { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt } };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.blogPost.findFirst({ where: { slug, published: true } });
  if (!post) notFound();
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro kicker={`${post.authorName} · ${formatStamp(post.publishedAt)}`} title={post.title} lede={post.excerpt} />
      <Prose text={post.content} />
    </div>
  );
}
