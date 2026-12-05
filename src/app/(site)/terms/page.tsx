import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Felt Need desk on this install.",
};

export default function TermsPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Terms"
        title="Using the desk"
        lede="Felt Need is a two-column notebook with a filing rule. These terms describe that use."
      />
      <p>
        You write your own lines. You are responsible for the words you store. The software files “Both lines are filled.”
        or “One line is still open.” and does nothing else with the meaning of those lines.
      </p>
      <p>
        Do not use the desk to store secrets that do not belong to you, or to harass someone. Admins may deactivate an
        account that breaks that limit. Staff may correct contact details. Staff may not change a role or delete an
        account.
      </p>
      <p>
        Plans listed on the public site are descriptions of desk size. This install does not sell a subscription and does
        not collect a card number. The journal is ordinary writing. It is not a service agreement beyond these terms.
      </p>
      <p>
        The desk is provided as the software on this machine. If a page fails, use the error screen and try again. There
        is no separate 500 address.
      </p>
    </div>
  );
}
