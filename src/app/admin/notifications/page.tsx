import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All notices" };

export default async function AdminNoticesPage() {
  await requirePermission("notifications.read");
  const rows = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { user: { select: { name: true, email: true } } },
  });
  return (
    <div>
      <PageIntro kicker="Notices" title="Across accounts" lede="A notice is stored when a note changes to both lines filled and the person asked to be told." />
      <div className="stack">
        {rows.length === 0 ? <p className="muted">No notices yet.</p> : null}
        {rows.map((row) => (
          <article className="chalk" key={row.id}>
            <p className="kicker">
              {formatStamp(row.createdAt)} · {row.user.name}
            </p>
            <h2>{row.title}</h2>
            <p>{row.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
