import { notFound } from "next/navigation";
import { NoteDetail } from "@/components/note-detail";
import { can } from "@/lib/permissions";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Office note" };

export default async function AdminNotePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("notes.read.all");
  const { id } = await params;
  const query = await searchParams;
  const note = await prisma.feltNote.findUnique({
    where: { id },
    include: { user: { select: { name: true, email: true } } },
  });
  if (!note) notFound();
  return (
    <NoteDetail
      note={note}
      editable={can(actor, "notes.write.all")}
      listHref="/admin/notes"
      editHref={`/admin/notes/${note.id}/edit`}
      returnTo="/admin/notes"
      saved={one(query.saved)}
      error={one(query.error)}
    />
  );
}
