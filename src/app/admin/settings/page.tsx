import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = new Map(rows.map((row) => [row.key, row.value]));
  return (
    <div>
      <PageIntro
        kicker="Settings"
        title="Install"
        lede="bothEnabled controls whether BOTH_LINES writes a sentence. Off leaves the stored sentence unchanged."
      />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <form action={saveSettings} className="fields">
        <label>
          Desk name
          <input name="companyName" defaultValue={map.get("companyName") || "Felt Need"} required />
        </label>
        <label>
          Support email
          <input name="supportEmail" type="email" defaultValue={map.get("supportEmail") || "desk@feltneed.test"} required />
        </label>
        <label>
          Notebook label
          <input name="deskName" defaultValue={map.get("deskName") || "Two-column desk"} required />
        </label>
        <label className="check">
          <input type="checkbox" name="bothEnabled" defaultChecked={(map.get("bothEnabled") || "true") === "true"} />
          bothEnabled
        </label>
        <button className="btn" type="submit">Save settings</button>
      </form>
    </div>
  );
}
