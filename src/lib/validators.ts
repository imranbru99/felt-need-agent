import { isDayKey, todayKey } from "@/lib/format";
import { lineText } from "@/lib/lines";

export type NoteInput = {
  writtenOn: string;
  felt: string;
  need: string;
};

export function parseNote(formData: FormData): { ok: true; data: NoteInput } | { ok: false; error: string } {
  const writtenOn = String(formData.get("writtenOn") || "").trim();
  const felt = lineText(String(formData.get("felt") || "")).slice(0, 600);
  const need = lineText(String(formData.get("need") || "")).slice(0, 600);
  if (!isDayKey(writtenOn)) return { ok: false, error: "Choose a real calendar day." };
  if (writtenOn > todayKey()) return { ok: false, error: "A note cannot be dated in the future." };
  if (!felt && !need) return { ok: false, error: "Write at least one of the two lines." };
  return { ok: true, data: { writtenOn, felt, need } };
}

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "").trim().toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "").trim().slice(0, max);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("://")) {
    return "/dashboard";
  }
  return value;
}

export function noteReturn(value: FormDataEntryValue | null, id?: string) {
  const text = typeof value === "string" ? value : "";
  if (text.startsWith("/admin/notes")) {
    return id ? `/admin/notes/${id}` : "/admin/notes";
  }
  return id ? `/notes/${id}` : "/notes";
}
