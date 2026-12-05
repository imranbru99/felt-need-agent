import { notFound } from "next/navigation";
import { NoteDetail } from "@/components/note-detail";
import { canEditNote, canViewNote } from "@/lib/access";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Note" };

export default async function NotePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const note = await prisma.feltNote.findUnique({
    where: { id },
    include: { user: { select: { name: true, email: true } } },
  });
  if (!note || !canViewNote(user, note.userId)) notFound();
  return (
    <NoteDetail
      note={note}
      editable={canEditNote(user, note.userId)}
      listHref="/notes"
      editHref={`/notes/${note.id}/edit`}
      returnTo="/notes"
      saved={one(query.saved)}
      error={one(query.error)}
    />
  );
}
