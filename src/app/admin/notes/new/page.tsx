import { PageIntro } from "@/components/bits";
import { NoteForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New office note" };

export default async function AdminNewNotePage() {
  const actor = await requirePermission("notes.write.all");
  const people = await activePeople();
  return (
    <div>
      <PageIntro kicker="Office" title="Write a note for someone" lede="The columns stay I felt and I need. You do not add a script." />
      <NoteForm people={people} canChooseOwner defaultOwner={actor.id} returnTo="/admin/notes" />
    </div>
  );
}
