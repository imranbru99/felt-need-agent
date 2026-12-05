import { PageIntro } from "@/components/bits";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "CSV" };

export default async function ExportPage() {
  const user = await requireUser();
  const all = can(user, "export.notes") || can(user, "notes.read.all");
  return (
    <div>
      <PageIntro
        kicker="CSV"
        title="Download the lines"
        lede="The file has the day, the person, I felt, I need, and the filed sentence."
      />
      <div className="actions">
        <a className="btn" href="/api/notes/export">
          My notes
        </a>
        {all ? (
          <a className="btn btn-slate" href="/api/notes/export?scope=all">
            Every note
          </a>
        ) : null}
      </div>
    </div>
  );
}
