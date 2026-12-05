import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp, one } from "@/lib/format";
import { markNotificationRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NoticesPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  const rows = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return (
    <div>
      <PageIntro kicker="Notices" title="Inside the desk" lede="Notices stay here. Felt Need does not send email." />
      <Flash saved={one(query.saved)} />
      <div className="stack">
        {rows.length === 0 ? <p className="muted">No notices yet.</p> : null}
        {rows.map((row) => (
          <article className="chalk" key={row.id}>
            <p className="kicker">{formatStamp(row.createdAt)}{row.read ? " · read" : " · new"}</p>
            <h2>{row.title}</h2>
            <p>{row.body}</p>
            {row.read ? null : (
              <form action={markNotificationRead}>
                <input type="hidden" name="id" value={row.id} />
                <button className="btn btn-ghost" type="submit">Mark read</button>
              </form>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
