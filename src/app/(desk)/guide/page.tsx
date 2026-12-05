import { PageIntro } from "@/components/bits";
import { BOTH_FILLED, LINE_OPEN } from "@/lib/lines";
import { bothEnabled, publicBrand } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Guide" };

export default async function GuidePage() {
  const [user, enabled, brand] = await Promise.all([requireUser(), bothEnabled(), publicBrand()]);
  return (
    <div className="prose">
      <PageIntro
        kicker={brand.deskName}
        title="How to keep a note"
        lede={`${user.name}, this page is the short guide for ${brand.companyName}.`}
      />
      <p>
        Write I felt in the rose column and I need in the slate column. Save when at least one line has words. The job
        BOTH_LINES then files a sentence if bothEnabled is on. Right now bothEnabled is {enabled ? "on" : "off"}.
      </p>
      <p>
        “{BOTH_FILLED}” is filed only when both lines are non-empty after trimming. “{LINE_OPEN}” is filed when either
        line is empty. The desk does not diagnose a relationship and does not suggest what someone should say.
      </p>
      <p>
        You can turn notices on or off under Preferences. A notice appears when a note changes to both lines filled. It
        repeats the filed sentence. It does not propose words for a conversation.
      </p>
      <p>Run the queue from the office button or with npm run jobs. Both paths use the same worker.</p>
    </div>
  );
}
