import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { seesAllNotes, visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { BOTH_FILLED, LINE_OPEN } from "@/lib/lines";
import { requireUser } from "@/server/session";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const where = visibleNotes(user);
  const [total, filled, open, waiting] = await Promise.all([
    prisma.feltNote.count({ where }),
    prisma.feltNote.count({ where: visibleNotes(user, { sentence: BOTH_FILLED }) }),
    prisma.feltNote.count({ where: visibleNotes(user, { sentence: LINE_OPEN }) }),
    prisma.feltNote.count({ where: visibleNotes(user, { sentence: "" }) }),
  ]);
  return (
    <div>
      <PageIntro
        kicker={user.name}
        title="The desk"
        lede={
          seesAllNotes(user)
            ? "Counts include every note this role can read."
            : "Counts are the notes on your own desk."
        }
      />
      <div className="stats">
        <div className="stat">
          <b>{total}</b>Notes
        </div>
        <div className="stat">
          <b>{filled}</b>Both lines filled
        </div>
        <div className="stat">
          <b>{open}</b>A line still open
        </div>
        <div className="stat">
          <b>{waiting}</b>Waiting for BOTH_LINES
        </div>
      </div>
      <div className="actions">
        <Link className="btn" href="/notes/new">
          New note
        </Link>
        <Link className="btn btn-slate" href="/pair">
          Read the columns
        </Link>
      </div>
    </div>
  );
}
