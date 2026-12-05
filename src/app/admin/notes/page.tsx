import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { NoteTable } from "@/components/note-table";
import { prisma } from "@/lib/db";
import { isDayKey, one } from "@/lib/format";
import { BOTH_FILLED, LINE_OPEN } from "@/lib/lines";
import { requirePermission } from "@/server/session";
import type { Prisma } from "@prisma/client";

export const metadata = { title: "Office notes" };

export default async function AdminNotesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; from?: string; to?: string; sentence?: string }>;
}) {
  await requirePermission("notes.read.all");
  const query = await searchParams;
  const from = one(query.from);
  const to = one(query.to);
  const sentence = one(query.sentence);
  const where: Prisma.FeltNoteWhereInput = {};
  const writtenOn: { gte?: string; lte?: string } = {};
  if (isDayKey(from)) writtenOn.gte = from;
  if (isDayKey(to)) writtenOn.lte = to;
  if (writtenOn.gte || writtenOn.lte) where.writtenOn = writtenOn;
  if (sentence === "filled") where.sentence = BOTH_FILLED;
  else if (sentence === "open") where.sentence = LINE_OPEN;
  else if (sentence === "waiting") where.sentence = "";
  const notes = await prisma.feltNote.findMany({
    where,
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ writtenOn: "desc" }, { createdAt: "desc" }],
    take: 200,
  });
  return (
    <div>
      <PageIntro kicker="Office" title="Every note" lede="The same two columns, for every account this role may read." />
      <Flash saved={one(query.saved)} />
      <form className="filters" method="get">
        <label>
          From
          <input type="date" name="from" defaultValue={from} />
        </label>
        <label>
          To
          <input type="date" name="to" defaultValue={to} />
        </label>
        <label>
          Sentence
          <select name="sentence" defaultValue={sentence}>
            <option value="">Any</option>
            <option value="filled">Both lines are filled.</option>
            <option value="open">One line is still open.</option>
            <option value="waiting">Waiting for BOTH_LINES</option>
          </select>
        </label>
        <button className="btn" type="submit">Filter</button>
      </form>
      <p>
        <Link className="btn" href="/admin/notes/new">New note</Link>
      </p>
      <NoteTable notes={notes} showPerson empty="No notes match this filter." base="/admin/notes" />
    </div>
  );
}
