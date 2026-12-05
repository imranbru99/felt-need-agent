import type { Metadata } from "next";
import { Flash, PageIntro } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { one } from "@/lib/format";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write the Felt Need desk. Messages stay on this install. No email is sent.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [query, user, brand] = await Promise.all([searchParams, getSessionUser(), publicBrand()]);
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Contact"
        title="Write the desk"
        lede={`Messages are stored for the office. Desk mail on the page is ${brand.supportEmail}. Nothing is emailed from this install.`}
      />
      <Flash saved={one(query.saved)} />
      {query.saved ? <p>The desk has the message.</p> : <ContactForm name={user?.name || ""} email={user?.email || ""} />}
    </div>
  );
}
