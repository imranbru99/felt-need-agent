import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function bothEnabled() {
  return (await getSetting("bothEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, deskName] = await Promise.all([
    getSetting("companyName", "Felt Need"),
    getSetting("supportEmail", "desk@feltneed.test"),
    getSetting("deskName", "Two-column desk"),
  ]);
  return { companyName, supportEmail, deskName };
}
