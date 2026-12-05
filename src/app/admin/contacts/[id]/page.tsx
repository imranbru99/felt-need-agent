import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Message" };

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const row = await prisma.contactMessage.findUnique({ where: { id } });
  if (!row) notFound();
  return (
    <div>
      <PageIntro kicker={formatStamp(row.createdAt)} title={row.subject} lede={`${row.name} · ${row.email}`} />
      <article className="chalk">
        <p>{row.message}</p>
      </article>
    </div>
  );
}
