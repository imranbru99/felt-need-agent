import Link from "next/link";
import { PageIntro, Sentence, TwoLines } from "@/components/bits";
import { seesAllNotes, visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { displayDay } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Two columns" };

export default async function PairPage() {
  const user = await requireUser();
  const notes = await prisma.feltNote.findMany({
    where: visibleNotes(user),
    include: { user: { select: { name: true } } },
    orderBy: [{ writtenOn: "desc" }, { createdAt: "desc" }],
    take: 12,
  });
  return (
    <div>
      <PageIntro
        kicker="Pair"
        title="Rose beside slate"
        lede="The latest notes, shown as two columns. The sentence under each pair is the filing result."
      />
      <div className="stack">
        {notes.length === 0 ? <p className="muted">No notes yet.</p> : null}
        {notes.map((note) => (
          <article key={note.id}>
            <p className="kicker">
              <Link href={`/notes/${note.id}`}>{displayDay(note.writtenOn)}</Link>
              {seesAllNotes(user) ? ` · ${note.user.name}` : ""}
            </p>
            <TwoLines felt={note.felt} need={note.need} />
            <p>
              <Sentence sentence={note.sentence} />
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
