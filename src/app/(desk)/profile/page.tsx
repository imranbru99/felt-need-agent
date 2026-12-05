import { Flash, PageIntro } from "@/components/bits";
import { PasswordForm, ProfileForm } from "@/components/forms";
import { one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Profile" };

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div>
      <PageIntro kicker={user.role} title="Profile" lede={user.email} />
      <Flash saved={one(query.saved)} />
      <ProfileForm name={user.name} phone={user.phone} address={user.address} />
      <h2 style={{ marginTop: "1.5rem" }}>Password</h2>
      <PasswordForm />
    </div>
  );
}
