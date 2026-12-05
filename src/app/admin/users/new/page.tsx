import { PageIntro } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New account" };

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <div>
      <PageIntro kicker="People" title="New account" lede="A password is required. Staff cannot choose a role other than USER." />
      <UserForm roles={roles} allowRole={actor.role === "ADMIN"} />
    </div>
  );
}
