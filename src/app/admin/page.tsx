import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { BOTH_FILLED, LINE_OPEN } from "@/lib/lines";
import { bothEnabled } from "@/lib/settings";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Office" };

export default async function AdminHome() {
  await requireDesk();
  const [people, notes, filled, open, jobs, messages, enabled] = await Promise.all([
    prisma.user.count(),
    prisma.feltNote.count(),
    prisma.feltNote.count({ where: { sentence: BOTH_FILLED } }),
    prisma.feltNote.count({ where: { sentence: LINE_OPEN } }),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.contactMessage.count(),
    bothEnabled(),
  ]);
  return (
    <div>
      <PageIntro
        kicker="Office"
        title="Felt Need desk"
        lede={`bothEnabled is ${enabled ? "on" : "off"}. Staff can work here. Staff cannot edit roles or delete users.`}
      />
      <div className="stats">
        <div className="stat"><b>{people}</b>People</div>
        <div className="stat"><b>{notes}</b>Notes</div>
        <div className="stat"><b>{filled}</b>Both filled</div>
        <div className="stat"><b>{open}</b>Line open</div>
      </div>
      <div className="stats">
        <div className="stat"><b>{jobs}</b>Jobs waiting</div>
        <div className="stat"><b>{messages}</b>Messages</div>
      </div>
      <div className="actions">
        <Link className="btn" href="/admin/jobs">Run BOTH_LINES</Link>
        <Link className="btn btn-slate" href="/admin/notes">Read notes</Link>
      </div>
    </div>
  );
}
