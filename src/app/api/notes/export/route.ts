import { NextResponse } from "next/server";
import { canViewNote } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";
import type { Prisma } from "@prisma/client";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required", { status: 401 });
  const url = new URL(request.url);
  const scope = url.searchParams.get("scope") || "own";
  const where: Prisma.FeltNoteWhereInput = {};
  if (scope === "all") {
    if (!can(user, "export.notes") && !can(user, "notes.read.all")) {
      return new NextResponse("Not allowed", { status: 403 });
    }
  } else if (!canViewNote(user, user.id) && !can(user, "notes.read.own")) {
    return new NextResponse("Not allowed", { status: 403 });
  } else {
    where.userId = user.id;
  }
  const rows = await prisma.feltNote.findMany({
    where,
    include: { user: { select: { email: true, name: true } } },
    orderBy: [{ writtenOn: "asc" }, { createdAt: "asc" }],
  });
  const csv = toCsv([
    ["day", "person", "email", "i_felt", "i_need", "sentence"],
    ...rows.map((row) => [row.writtenOn, row.user.name, row.user.email, row.felt, row.need, row.sentence]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="felt-need-notes.csv"',
    },
  });
}
