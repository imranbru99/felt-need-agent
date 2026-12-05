import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { BOTH_FILLED, LINE_OPEN } from "@/lib/lines";

export const metadata: Metadata = {
  title: "How it works",
  description: "Write I felt, write I need, and let BOTH_LINES file one sentence from whether both lines are non-empty.",
};

export default function HowPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="How it works"
        title="Write, trim, file"
        lede="A note has two fields. The job looks at those fields after trimming and files one sentence."
      />
      <h2>1. Choose the day</h2>
      <p>Each note sits on a calendar day that is today or earlier. You can keep more than one note on the same day.</p>
      <h2>2. Fill the columns you have</h2>
      <p>
        The rose field is I felt. The slate field is I need. You may save a note with only one of them. You may not save a
        note with both fields empty. A field that contains only spaces is empty.
      </p>
      <h2>3. BOTH_LINES files the sentence</h2>
      <p>
        If both fields are non-empty after trimming, the job files “{BOTH_FILLED}” If either field is empty after
        trimming, the job files “{LINE_OPEN}” The flag bothEnabled must be on. When it is off, the job records a skip and
        leaves the stored sentence unchanged.
      </p>
      <h2>4. Read it back</h2>
      <p>
        The pair view shows the two columns. The filled list and the open list follow the filed sentence. A CSV download
        keeps the day, both lines, and the sentence. None of those views adds a script or a diagnosis.
      </p>
    </div>
  );
}
