import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { BOTH_FILLED, BOTH_LINES, sentenceFor } from "@/lib/lines";
import { bothEnabled } from "@/lib/settings";

type LinePayload = { noteId?: string; userId?: string };

function parsePayload(payload: string): LinePayload {
  try {
    const parsed = JSON.parse(payload) as LinePayload;
    return {
      noteId: typeof parsed.noteId === "string" ? parsed.noteId : undefined,
      userId: typeof parsed.userId === "string" ? parsed.userId : undefined,
    };
  } catch {
    return {};
  }
}

async function fileOne(
  note: {
    id: string;
    writtenOn: string;
    felt: string;
    need: string;
    sentence: string;
    userId: string;
    user: { notifyOnNote: boolean };
  },
  actorId: string | null,
) {
  const sentence = sentenceFor(note);
  const changed = note.sentence !== sentence;
  await prisma.feltNote.update({
    where: { id: note.id },
    data: { sentence },
  });
  if (changed && sentence === BOTH_FILLED && note.user.notifyOnNote) {
    await prisma.notification.create({
      data: {
        userId: note.userId,
        title: BOTH_FILLED,
        body: `The note dated ${note.writtenOn} has words in both columns. BOTH_LINES filed: ${BOTH_FILLED}`,
      },
    });
  }
  await writeAudit(actorId, "note.sentence", "FeltNote", note.id, `Filed "${sentence}" for ${note.writtenOn}.`);
  return sentence;
}

export async function applyBothLines(payload: string, actorId: string | null) {
  const parsed = parsePayload(payload);
  const enabled = await bothEnabled();

  if (parsed.noteId) {
    const note = await prisma.feltNote.findUnique({
      where: { id: parsed.noteId },
      include: { user: { select: { notifyOnNote: true, email: true } } },
    });
    if (!note) throw new Error("That note is no longer on the desk.");
    if (!enabled) {
      await writeAudit(
        actorId,
        "note.sentence.skip",
        "FeltNote",
        note.id,
        `Skipped ${note.writtenOn} because bothEnabled is off.`,
      );
      return `Skipped ${note.writtenOn} because bothEnabled is off. The stored sentence was left unchanged.`;
    }
    const sentence = await fileOne(note, actorId);
    return `Filed "${sentence}" for ${note.writtenOn}.`;
  }

  if (parsed.userId) {
    const person = await prisma.user.findUnique({ where: { id: parsed.userId } });
    if (!person) throw new Error("That person is no longer on this install.");
    const notes = await prisma.feltNote.findMany({
      where: { userId: parsed.userId },
      include: { user: { select: { notifyOnNote: true } } },
      orderBy: { writtenOn: "asc" },
    });
    if (!enabled) {
      await writeAudit(
        actorId,
        "note.sentence.skip",
        "User",
        person.id,
        `Skipped ${notes.length} notes for ${person.email} because bothEnabled is off.`,
      );
      return `Skipped ${notes.length} notes for ${person.email} because bothEnabled is off. Stored sentences were left unchanged.`;
    }
    let filled = 0;
    for (const note of notes) {
      const sentence = await fileOne(note, actorId);
      if (sentence === BOTH_FILLED) filled += 1;
    }
    return `Filed sentences for ${notes.length} notes belonging to ${person.email}. Both lines filled: ${filled}.`;
  }

  throw new Error("BOTH_LINES needs a noteId or a userId.");
}

async function samePending(payload: LinePayload) {
  const pending = await prisma.job.findMany({
    where: { type: BOTH_LINES, status: "pending" },
    select: { payload: true },
  });
  return pending.some((job) => {
    const parsed = parsePayload(job.payload);
    if (payload.noteId) return parsed.noteId === payload.noteId && !parsed.userId;
    if (payload.userId) return parsed.userId === payload.userId && !parsed.noteId;
    return false;
  });
}

export async function enqueueLines(createdById: string, payload: LinePayload, runAt = new Date()) {
  if (!payload.noteId && !payload.userId) return null;
  if (await samePending(payload)) return null;
  return prisma.job.create({
    data: {
      type: BOTH_LINES,
      payload: JSON.stringify(payload),
      status: "pending",
      runAt,
      createdById,
    },
  });
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      if (job.type !== BOTH_LINES) {
        throw new Error(`No handler is registered for job type ${job.type}.`);
      }
      const result = await applyBothLines(job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
