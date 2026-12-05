import Link from "next/link";
import { PageIntro, Sentence } from "@/components/bits";
import { visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { displayDay, recentKeys } from "@/lib/format";
import { lineText } from "@/lib/lines";
import { requireUser } from "@/server/session";

export const metadata = { title: "Week" };

export default async function WeekPage() {
  const user = await requireUser();
  const keys = recentKeys(7);
  const notes = await prisma.feltNote.findMany({
    where: visibleNotes(user, { writtenOn: { in: keys } }),
    orderBy: [{ writtenOn: "desc" }, { createdAt: "desc" }],
  });
  return (
    <div>
      <PageIntro kicker="Week" title="Seven days" lede="Each day lists the notes dated on it. A quiet day is still a day." />
      <div className="stack">
        {keys.map((key) => {
          const rows = notes.filter((note) => note.writtenOn === key);
          return (
            <article className="chalk" key={key}>
              <h2>{displayDay(key)}</h2>
              {rows.length === 0 ? <p className="muted">No note.</p> : null}
              {rows.map((note) => (
                <p key={note.id}>
                  <Link href={`/notes/${note.id}`}>{lineText(note.felt) || "I felt is open"}</Link>
                  {" · "}
                  {lineText(note.need) || "I need is open"}
                  {" · "}
                  <Sentence sentence={note.sentence} />
                </p>
              ))}
            </article>
          );
        })}
      </div>
    </div>
  );
}
