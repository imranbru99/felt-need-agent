import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Messages" };

export default async function ContactsPage() {
  await requirePermission("messages.read");
  const rows = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  return (
    <div>
      <PageIntro kicker="Messages" title="From the contact form" lede="These stay on the install. No email is sent." />
      <div className="stack">
        {rows.length === 0 ? <p className="muted">No messages yet.</p> : null}
        {rows.map((row) => (
          <article className="chalk" key={row.id}>
            <p className="kicker">{formatStamp(row.createdAt)}</p>
            <h2>
              <Link href={`/admin/contacts/${row.id}`}>{row.subject}</Link>
            </h2>
            <p>
              {row.name} · {row.email}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
