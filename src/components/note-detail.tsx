import Link from "next/link";
import { Flash, PageIntro, Sentence, TwoLines } from "@/components/bits";
import { displayDay } from "@/lib/format";
import { deleteNote } from "@/server/note-actions";

export function NoteDetail({
  note,
  editable,
  listHref,
  editHref,
  returnTo,
  saved,
  error,
}: {
  note: {
    id: string;
    writtenOn: string;
    felt: string;
    need: string;
    sentence: string;
    user: { name: string };
  };
  editable: boolean;
  listHref: string;
  editHref: string;
  returnTo: string;
  saved?: string;
  error?: string;
}) {
  return (
    <div>
      <PageIntro
        kicker={note.user.name}
        title={displayDay(note.writtenOn)}
        lede="The columns are what you wrote. The sentence is what BOTH_LINES filed."
      />
      <Flash saved={saved} error={error} />
      <TwoLines felt={note.felt} need={note.need} />
      <article className="sentence-card">
        <h2>Filed sentence</h2>
        <p>
          <Sentence sentence={note.sentence} />
        </p>
      </article>
      <div className="actions">
        {editable ? (
          <Link className="btn" href={editHref}>
            Edit lines
          </Link>
        ) : null}
        <Link className="btn btn-ghost" href={listHref}>
          All notes
        </Link>
      </div>
      {editable ? (
        <form action={deleteNote} className="fields" style={{ marginTop: "1rem" }}>
          <input type="hidden" name="id" value={note.id} />
          <input type="hidden" name="returnTo" value={returnTo} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Remove this note
          </label>
          <button className="btn btn-ghost" type="submit">
            Delete note
          </button>
        </form>
      ) : null}
    </div>
  );
}
