import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { BOTH_FILLED, LINE_OPEN } from "@/lib/lines";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Felt Need does not diagnose a relationship and does not suggest what someone should say.",
};

export default function DisclaimerPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Disclaimer"
        title="Two lines, and a filing sentence"
        lede="Read this before you treat a filed sentence as anything more than a check that both fields have words."
      />
      <p>
        Felt Need does not diagnose a relationship. It does not score closeness, blame, or health. It does not suggest
        what someone should say. The only sentences it files are “{BOTH_FILLED}” and “{LINE_OPEN}”
      </p>
      <p>
        Those sentences describe the form of the note after trimming. They do not describe the people in your life. If a
        conversation needs care beyond a notebook, that care lives outside this desk.
      </p>
      <p>
        Journal posts explain the columns and the job. They are not instructions for a talk. Quotes on the home page are
        about keeping the notebook, not about how another person should respond.
      </p>
    </div>
  );
}
