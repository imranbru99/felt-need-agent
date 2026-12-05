import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Features",
  description: "Two-column notes, BOTH_LINES filing, bothEnabled, CSV export, roles, a journal, and a dark and light desk.",
};

const FEATURES = [
  ["Two fields", "Every note stores I felt and I need. Those are the only content fields."],
  ["Trim rule", "BOTH_LINES treats a line as filled only when text remains after trimming."],
  ["bothEnabled", "The office flag. Off means the job skips and leaves the stored sentence alone."],
  ["CSV", "Download your notes, or every note if your role may export the desk."],
  ["Roles", "ADMIN, STAFF, and USER. Staff cannot edit roles or delete users."],
  ["Journal", "A real public journal with drafts in the office and published posts on the site."],
  ["Notices", "An in-app notice when a note changes to both lines filled. No mail is sent."],
  ["Theme", "Day paper and Night slate, stored in the browser, with the two columns intact."],
];

export default function FeaturesPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Features"
        title="What the desk actually does"
        lede="The product is a filing desk for two lines. The features below are the ones that ship."
      />
      <div className="grid-2">
        {FEATURES.map(([title, body]) => (
          <article className="chalk" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
