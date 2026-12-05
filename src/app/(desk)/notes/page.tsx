import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { NoteTable } from "@/components/note-table";
import { canWriteNotes, seesAllNotes, visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { isDayKey, one } from "@/lib/format";
import { BOTH_FILLED, LINE_OPEN } from "@/lib/lines";
import { requireUser } from "@/server/session";
import type { Prisma } from "@prisma/client";

export const metadata = { title: "Notes" };

export default async function NotesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; from?: string; to?: string; sentence?: string; line?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const from = one(query.from);
  const to = one(query.to);
  const sentence = one(query.sentence);
  const line = one(query.line);
  const extra: Prisma.FeltNoteWhereInput = {};
  const writtenOn: { gte?: string; lte?: string } = {};
  if (isDayKey(from)) writtenOn.gte = from;
  if (isDayKey(to)) writtenOn.lte = to;
  if (writtenOn.gte || writtenOn.lte) extra.writtenOn = writtenOn;
  if (sentence === "filled") extra.sentence = BOTH_FILLED;
  else if (sentence === "open") extra.sentence = LINE_OPEN;
  else if (sentence === "waiting") extra.sentence = "";
  if (line === "felt") {
    extra.felt = { not: "" };
    extra.need = "";
  } else if (line === "need") {
    extra.need = { not: "" };
    extra.felt = "";
  } else if (line === "both") {
    extra.felt = { not: "" };
    extra.need = { not: "" };
  }
  const notes = await prisma.feltNote.findMany({
    where: visibleNotes(user, extra),
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ writtenOn: "desc" }, { createdAt: "desc" }],
    take: 200,
  });
  return (
    <div>
      <PageIntro kicker="Notes" title="Every note you can see" lede="Filter by the filed sentence or by which column has words." />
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
        <label>
          Column
          <select name="line" defaultValue={line}>
            <option value="">Any</option>
            <option value="felt">Only I felt</option>
            <option value="need">Only I need</option>
            <option value="both">Both lines have words</option>
          </select>
        </label>
        <button className="btn" type="submit">Filter</button>
      </form>
      {canWriteNotes(user) ? (
        <p>
          <Link className="btn" href="/notes/new">New note</Link>
        </p>
      ) : null}
      <NoteTable notes={notes} showPerson={seesAllNotes(user)} empty="No notes match this filter." base="/notes" />
    </div>
  );
}
