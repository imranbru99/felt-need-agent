import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "About",
  description: "Felt Need started as a paper split down the middle: rose for I felt, slate for I need, and no advice in the margin.",
};

export default function AboutPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="About"
        title="A desk that stops at two lines"
        lede="Felt Need is for people who want a record of a feeling and a need, kept side by side, without a program that explains the relationship."
      />
      <p>
        The first paper version lived on a kitchen table in a rented flat. The left half was rose card. The right half was
        slate card. Dinner conversations were long. The paper was short on purpose. One line for what was felt. One line
        for what was needed. Nothing in the gutter between them.
      </p>
      <p>
        People asked the paper to do more. They wanted a label for the evening, a score for how close two people were, or
        a sentence they could hand to someone else. Those requests stayed off the page. A feeling written in your words is
        already complete. A need written in your words is already complete. A blank line is also complete: it means that
        line is still open.
      </p>
      <p>
        The software keeps that limit. BOTH_LINES reads the two fields after trimming and files one of two sentences. It
        does not diagnose a relationship. It does not suggest what someone should say. The office can run the job, export
        a CSV, and publish the journal. The columns stay yours.
      </p>
      <p>
        Mira Solano keeps the install. Ellis Ward works the office desk and cannot change roles or delete accounts. Jonah
        Peck keeps a personal desk. The same three seats exist on every fresh seed so the rule can be checked.
      </p>
    </div>
  );
}
