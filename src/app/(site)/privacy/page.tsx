import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Felt Need stores accounts, notes, and sessions on this install.",
};

export default function PrivacyPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Privacy"
        title="What stays on this install"
        lede="Felt Need keeps accounts, notes, and messages in a SQLite file on the machine that runs the desk."
      />
      <p>
        An account stores a name, email, optional phone and address, a bcrypt password hash, a role, and whether you want
        an in-app notice when both lines are filled. The session is an HS256 JSON Web Token in an httpOnly cookie. The
        cookie is not readable by page scripts.
      </p>
      <p>
        A note stores the day, the I felt line, the I need line, and the sentence BOTH_LINES filed. The office can read
        notes when the role allows it. A member sees their own notes. CSV export follows the same boundary.
      </p>
      <p>
        Contact messages stay in the database for the office. The desk does not send email. There is no upload bucket and
        no payment processor. The dark and light choice is stored in your browser under the key feltneed-theme.
      </p>
      <p>
        To close an account, an admin can delete it. Staff cannot delete users. Deleting an account removes its notes and
        notices. Audit rows may remain with the actor cleared.
      </p>
    </div>
  );
}
