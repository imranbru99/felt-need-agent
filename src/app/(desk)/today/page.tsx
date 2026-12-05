import { PageIntro } from "@/components/bits";
import { NoteTable } from "@/components/note-table";
import { visibleNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { displayDay, todayKey } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Today" };

export default async function TodayPage() {
  const user = await requireUser();
  const day = todayKey();
  const notes = await prisma.feltNote.findMany({
    where: visibleNotes(user, { writtenOn: day }),
    include: { user: { select: { name: true, email: true } } },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <PageIntro kicker="Today" title={displayDay(day)} lede="Notes dated today. Older notes stay on the week and the full list." />
      <NoteTable notes={notes} showPerson base="/notes" empty="No note is dated today." />
    </div>
  );
}
