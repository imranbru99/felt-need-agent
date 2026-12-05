import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { BOTH_FILLED, LINE_OPEN } from "@/lib/lines";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about the two lines, BOTH_LINES, bothEnabled, staff limits, and what Felt Need refuses to do.",
};

const FAQ = [
  {
    q: "What does a note contain?",
    a: "Two fields: I felt and I need. A day sits beside them so you can find the note later. The filed sentence is stored by the job, not typed by you.",
  },
  {
    q: "When does the desk file Both lines are filled?",
    a: `BOTH_LINES files “${BOTH_FILLED}” only when both fields are non-empty after trimming.`,
  },
  {
    q: "What if one line is blank?",
    a: `If either field is empty after trimming, the job files “${LINE_OPEN}” A field of only spaces is empty.`,
  },
  {
    q: "Will it tell me what to say?",
    a: "No. Felt Need does not suggest what someone should say. It also does not diagnose a relationship.",
  },
  {
    q: "What is bothEnabled?",
    a: "An office flag. When it is on, BOTH_LINES writes the sentence. When it is off, the job skips and leaves the stored sentence unchanged.",
  },
  {
    q: "What can staff do?",
    a: "Staff can read notes, run jobs, and edit the journal and site copy. Staff cannot edit roles and cannot delete users. Those checks live in the server actions.",
  },
  {
    q: "Is there email or a payment page?",
    a: "No. Notices stay inside the desk. Plans are descriptions. There is no checkout, no upload, and no live model.",
  },
];

export default function FaqPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro kicker="FAQ" title="Plain answers" lede="The short version of the desk, in the same words the job uses." />
      <div className="stack">
        {FAQ.map((item) => (
          <article className="chalk" key={item.q}>
            <h2>{item.q}</h2>
            <p>{item.a}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
