import Link from "next/link";
import { BOTH_FILLED, LINE_OPEN, lineText } from "@/lib/lines";

export function Logo() {
  return (
    <Link href="/" className="brand-lock">
      <span className="mark" aria-hidden="true">
        <span />
        <span />
      </span>
      Felt Need
    </Link>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header className="intro">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function Flash({
  saved,
  error,
  processed,
  completed,
  failed,
}: {
  saved?: string;
  error?: string;
  processed?: string;
  completed?: string;
  failed?: string;
}) {
  if (error === "confirm") return <p className="note-bad" role="alert">Tick the confirm box before removing a row.</p>;
  if (error === "self") return <p className="note-bad" role="alert">You cannot delete the account you are signed in with.</p>;
  if (error === "last-admin") return <p className="note-bad" role="alert">Keep at least one admin account.</p>;
  if (error === "description") return <p className="note-bad" role="alert">Write a longer role description.</p>;
  if (error === "admin-lock") {
    return <p className="note-bad" role="alert">The admin role keeps delete-account and edit-role permissions.</p>;
  }
  if (error === "staff-lock") {
    return <p className="note-bad" role="alert">Staff cannot edit roles and cannot delete users. Those permissions stay off the staff role.</p>;
  }
  if (error === "email") return <p className="note-bad" role="alert">Enter a valid support email.</p>;
  if (error === "person") return <p className="note-bad" role="alert">Choose an active person, or a note that still exists.</p>;
  if (error === "fields") return <p className="note-bad" role="alert">Check the required fields.</p>;
  if (saved === "queued") return <p className="note-ok" role="status">That BOTH_LINES job is already waiting.</p>;
  if (saved && processed) {
    return (
      <p className="note-ok" role="status">
        Processed {processed}. Completed {completed || "0"}. Failed {failed || "0"}.
      </p>
    );
  }
  if (saved) return <p className="note-ok" role="status">Saved.</p>;
  return null;
}

export function TwoLines({ felt, need }: { felt: string; need: string }) {
  const left = lineText(felt);
  const right = lineText(need);
  return (
    <div className="split">
      <div className="col-felt">
        <p className="col-label">I felt</p>
        <p>{left || "This line is open."}</p>
      </div>
      <div className="col-need">
        <p className="col-label">I need</p>
        <p>{right || "This line is open."}</p>
      </div>
    </div>
  );
}

export function Sentence({ sentence }: { sentence: string }) {
  if (!sentence) return <span className="muted">Waiting for BOTH_LINES</span>;
  if (sentence === BOTH_FILLED) return <strong className="band band-filled">{sentence}</strong>;
  if (sentence === LINE_OPEN) return <span className="band band-open">{sentence}</span>;
  return <span>{sentence}</span>;
}

export function Prose({ text }: { text: string }) {
  const paragraphs = text.split(/\n\n+/).map((paragraph) => paragraph.trim()).filter(Boolean);
  return (
    <div className="prose">
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
    </div>
  );
}
