import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Account" };

export default async function UserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const person = await prisma.user.findUnique({ where: { id }, include: { role: true } });
  if (!person) notFound();
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const canEdit = actor.role === "ADMIN" || (actor.permissions.includes("users.write") && person.role.name !== "ADMIN");
  return (
    <div>
      <PageIntro kicker={person.role.name} title={person.name} lede={person.email} />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {canEdit ? (
        <UserForm
          user={{
            id: person.id,
            name: person.name,
            email: person.email,
            phone: person.phone,
            address: person.address,
            roleId: person.roleId,
            active: person.active,
            notifyOnNote: person.notifyOnNote,
          }}
          roles={roles}
          allowRole={actor.role === "ADMIN"}
        />
      ) : (
        <p>Staff accounts cannot edit an admin.</p>
      )}
      {actor.role === "ADMIN" ? (
        <form action={deleteUser} className="fields" style={{ marginTop: "1.5rem" }}>
          <input type="hidden" name="id" value={person.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Delete this account and its notes
          </label>
          <button className="btn btn-ghost" type="submit">Delete account</button>
        </form>
      ) : (
        <p className="muted">Staff cannot delete users.</p>
      )}
    </div>
  );
}
