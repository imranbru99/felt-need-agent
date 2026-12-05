import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "If a page fails",
  description: "Felt Need has no 500 route. A failed view uses the error screen for that page.",
};

export default function ServerErrorPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="If a page fails"
        title="There is no 500 route"
        lede="When a view breaks, Felt Need shows the error screen for that page. This address explains that, and it is not an error itself."
      />
      <p>
        Retry the page. If the desk still will not load, sign in again. A failed render does not file a sentence and it
        does not change your lines. The desk still does not diagnose a relationship and does not suggest what someone
        should say.
      </p>
      <p>
        <Link className="btn" href="/">
          Home
        </Link>
      </p>
    </div>
  );
}
