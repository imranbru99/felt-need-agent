import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Roles" };

export default async function RolesPage() {
  await requireDesk();
  const roles = await prisma.role.findMany({ include: { permissions: true }, orderBy: { name: "asc" } });
  return (
    <div>
      <PageIntro kicker="Roles" title="ADMIN, STAFF, USER" lede="Staff can read this list. Only an admin can change it." />
      <div className="stack">
        {roles.map((role) => (
          <article className="chalk" key={role.id}>
            <h2>
              <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
            </h2>
            <p>{role.description}</p>
            <p className="muted">{role.permissions.length} permissions</p>
          </article>
        ))}
      </div>
    </div>
  );
}
