import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "People" };

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("users.read");
  const query = await searchParams;
  const people = await prisma.user.findMany({ include: { role: true }, orderBy: { name: "asc" } });
  return (
    <div>
      <PageIntro kicker="People" title="Accounts" lede="Staff can update contact details. Role changes and deletion stay with an admin." />
      <Flash saved={one(query.saved)} />
      <p>
        <Link className="btn" href="/admin/users/new">New account</Link>
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Active</th>
            </tr>
          </thead>
          <tbody>
            {people.map((person) => (
              <tr key={person.id}>
                <td><Link href={`/admin/users/${person.id}`}>{person.name}</Link></td>
                <td>{person.email}</td>
                <td>{person.role.name}</td>
                <td>{person.active ? "yes" : "no"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
