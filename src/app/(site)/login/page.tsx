import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { LoginForm } from "@/components/forms";
import { one } from "@/lib/format";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Felt Need desk.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const query = await searchParams;
  const next = one(query.next);
  const safe = next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro kicker="Sign in" title="Open your two columns" lede="Use the email and password for this install." />
      <LoginForm next={safe} />
      <p>
        New here? <Link href="/register">Open a desk</Link>
      </p>
    </div>
  );
}
