import { PageIntro } from "@/components/bits";
import { NoteForm } from "@/components/forms";
import { activePeople, canWriteAllNotes, canWriteNotes } from "@/lib/access";
import { redirect } from "next/navigation";
import { requireUser } from "@/server/session";

export const metadata = { title: "New note" };

export default async function NewNotePage() {
  const user = await requireUser();
  if (!canWriteNotes(user)) redirect("/forbidden");
  const people = canWriteAllNotes(user) ? await activePeople() : [];
  return (
    <div>
      <PageIntro
        kicker="New note"
        title="Two lines"
        lede="Rose on the left, slate on the right. Write the lines you have. Leave the other open."
      />
      <NoteForm people={people} canChooseOwner={canWriteAllNotes(user)} defaultOwner={user.id} returnTo="/notes" />
    </div>
  );
}
