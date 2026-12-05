import { notFound, redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { NoteForm } from "@/components/forms";
import { activePeople, canEditNote, canViewNote, canWriteAllNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Edit note" };

export default async function EditNotePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const note = await prisma.feltNote.findUnique({ where: { id } });
  if (!note || !canViewNote(user, note.userId)) notFound();
  if (!canEditNote(user, note.userId)) redirect("/forbidden");
  const people = canWriteAllNotes(user) ? await activePeople() : [];
  return (
    <div>
      <PageIntro kicker="Edit" title="Change the lines" lede="Saving runs BOTH_LINES again when bothEnabled is on." />
      <NoteForm note={note} people={people} canChooseOwner={canWriteAllNotes(user)} returnTo="/notes" />
    </div>
  );
}
