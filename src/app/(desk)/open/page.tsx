import { PageIntro } from "@/components/bits";
import { NoteTable } from "@/components/note-table";
import { seesAllNotes, visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { LINE_OPEN } from "@/lib/lines";
import { requireUser } from "@/server/session";

export const metadata = { title: "Line open" };

export default async function OpenPage() {
  const user = await requireUser();
  const notes = await prisma.feltNote.findMany({
    where: visibleNotes(user, { sentence: LINE_OPEN }),
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ writtenOn: "desc" }, { createdAt: "desc" }],
    take: 200,
  });
  return (
    <div>
      <PageIntro
        kicker="Line open"
        title="One line is still open."
        lede="These notes are missing words in at least one column after trimming. The open line stays blank until you write it."
      />
      <NoteTable notes={notes} showPerson={seesAllNotes(user)} empty="No note is waiting on an open line." base="/notes" />
    </div>
  );
}
