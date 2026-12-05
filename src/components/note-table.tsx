import Link from "next/link";
import { Sentence } from "@/components/bits";
import { displayDay } from "@/lib/format";
import { lineText } from "@/lib/lines";

export type NoteRow = {
  id: string;
  writtenOn: string;
  felt: string;
  need: string;
  sentence: string;
  user?: { name: string; email: string };
};

export function NoteTable({
  notes,
  showPerson,
  empty,
  base,
}: {
  notes: NoteRow[];
  showPerson: boolean;
  empty: string;
  base: string;
}) {
  if (!notes.length) return <p className="muted">{empty}</p>;
  return (
    <div className="table-wrap">
      <table className="data">
        <thead>
          <tr>
            <th>Day</th>
            {showPerson ? <th>Person</th> : null}
            <th>I felt</th>
            <th>I need</th>
            <th>Sentence</th>
          </tr>
        </thead>
        <tbody>
          {notes.map((note) => (
            <tr key={note.id}>
              <td>
                <Link href={`${base}/${note.id}`}>{displayDay(note.writtenOn)}</Link>
              </td>
              {showPerson ? <td>{note.user?.name}</td> : null}
              <td>{lineText(note.felt) || "Open"}</td>
              <td>{lineText(note.need) || "Open"}</td>
              <td>
                <Sentence sentence={note.sentence} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
