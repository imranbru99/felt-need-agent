"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEditNote, canWriteAllNotes, canWriteNotes, resolveOwnerId } from "@/lib/access";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { enqueueLines, processDueJobs } from "@/lib/jobs";
import type { FormState } from "@/lib/types";
import { noteReturn, parseNote } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refresh() {
  revalidatePath("/dashboard");
  revalidatePath("/today");
  revalidatePath("/notes");
  revalidatePath("/open");
  revalidatePath("/filled");
  revalidatePath("/pair");
  revalidatePath("/week");
  revalidatePath("/notifications");
  revalidatePath("/admin");
  revalidatePath("/admin/notes");
  revalidatePath("/admin/jobs");
}

export async function saveNote(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!canWriteNotes(actor)) return { error: "Your role cannot edit notes." };

  const parsed = parseNote(formData);
  if (!parsed.ok) return { error: parsed.error };

  const id = String(formData.get("id") || "");
  const ownerId = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
  if (!ownerId) return { error: "Choose a person who has an active account." };
  const summary = `${parsed.data.felt ? "felt" : "open"} / ${parsed.data.need ? "need" : "open"}`;

  if (id) {
    const existing = await prisma.feltNote.findUnique({ where: { id } });
    if (!existing) return { error: "That note is no longer on the desk." };
    if (!canEditNote(actor, existing.userId)) return { error: "You can edit only your own notes." };
    const userId = canWriteAllNotes(actor) ? ownerId : existing.userId;
    await prisma.feltNote.update({
      where: { id },
      data: { ...parsed.data, userId },
    });
    await writeAudit(actor.id, "note.update", "FeltNote", id, `${parsed.data.writtenOn}: ${summary}.`);
    await enqueueLines(actor.id, { noteId: id });
    await processDueJobs();
    refresh();
    redirect(`${noteReturn(formData.get("returnTo"), id)}?saved=1`);
  }

  const created = await prisma.feltNote.create({
    data: { ...parsed.data, userId: ownerId, sentence: "" },
  });
  await writeAudit(actor.id, "note.create", "FeltNote", created.id, `${parsed.data.writtenOn}: ${summary}.`);
  await enqueueLines(actor.id, { noteId: created.id });
  await processDueJobs();
  refresh();
  redirect(`${noteReturn(formData.get("returnTo"), created.id)}?saved=1`);
}

export async function deleteNote(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const note = await prisma.feltNote.findUnique({ where: { id } });
  const back = noteReturn(formData.get("returnTo"));
  if (!note) redirect(back);
  if (!canEditNote(actor, note.userId)) redirect("/forbidden");
  if (formData.get("confirm") !== "on") redirect(`${noteReturn(formData.get("returnTo"), id)}?error=confirm`);
  await prisma.feltNote.delete({ where: { id } });
  await writeAudit(actor.id, "note.delete", "FeltNote", id, `Removed the note for ${note.writtenOn}.`);
  refresh();
  redirect(`${back}?saved=1`);
}
