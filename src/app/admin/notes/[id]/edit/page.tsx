import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { NoteForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit office note" };

export default async function AdminEditNotePage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("notes.write.all");
  const { id } = await params;
  const note = await prisma.feltNote.findUnique({ where: { id } });
  if (!note) notFound();
  const people = await activePeople();
  return (
    <div>
      <PageIntro kicker="Office" title="Edit the two lines" lede="Saving queues BOTH_LINES for this note." />
      <NoteForm note={note} people={people} canChooseOwner returnTo="/admin/notes" />
    </div>
  );
}
