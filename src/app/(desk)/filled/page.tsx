import { PageIntro } from "@/components/bits";
import { NoteTable } from "@/components/note-table";
import { seesAllNotes, visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { BOTH_FILLED } from "@/lib/lines";
import { requireUser } from "@/server/session";

export const metadata = { title: "Both filled" };

export default async function FilledPage() {
  const user = await requireUser();
  const notes = await prisma.feltNote.findMany({
    where: visibleNotes(user, { sentence: BOTH_FILLED }),
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ writtenOn: "desc" }, { createdAt: "desc" }],
    take: 200,
  });
  return (
    <div>
      <PageIntro
        kicker="Both filled"
        title="Both lines are filled."
        lede="These notes have words in I felt and in I need after trimming. The list follows the filed sentence."
      />
      <NoteTable notes={notes} showPerson={seesAllNotes(user)} empty="No note has both lines filed yet." base="/notes" />
    </div>
  );
}
