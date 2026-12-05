import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { BOTH_FILLED, LINE_OPEN } from "@/lib/lines";

export const metadata: Metadata = {
  title: "Sentences",
  description: "BOTH_LINES files Both lines are filled or One line is still open. It does not write a third sentence.",
};

export default function SentencesPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Sentences"
        title="Two sentences, and only those"
        lede="The job is named BOTH_LINES. It files one sentence from the trim of the two fields."
      />
      <article className="sentence-card">
        <h2>{BOTH_FILLED}</h2>
        <p>Filed only when I felt and I need are both non-empty after trimming.</p>
      </article>
      <article className="sentence-card">
        <h2>{LINE_OPEN}</h2>
        <p>Filed when either line is empty after trimming, including a line that holds only spaces.</p>
      </article>
      <p>
        There is no sentence for a kind of relationship, and no sentence that tells you what to say next. If you want
        different words in a column, edit the column. The job will file again from the new text.
      </p>
      <p>
        A note that has not been filed yet shows “Waiting for BOTH_LINES”. That happens when bothEnabled is off, or when
        the queue has not run. Saving a note from the desk runs the job immediately when the flag is on.
      </p>
    </div>
  );
}
