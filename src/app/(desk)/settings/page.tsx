import { Flash, PageIntro } from "@/components/bits";
import { one } from "@/lib/format";
import { savePreferences } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Preferences" };

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div>
      <PageIntro
        kicker="Preferences"
        title="Notices"
        lede="When this is on, a notice is stored if BOTH_LINES changes a note to both lines filled."
      />
      <Flash saved={one(query.saved)} />
      <form action={savePreferences} className="fields">
        <label className="check">
          <input type="checkbox" name="notifyOnNote" defaultChecked={user.notifyOnNote} />
          Tell me inside the desk when both lines are filled
        </label>
        <button className="btn" type="submit">Save preferences</button>
      </form>
    </div>
  );
}
