import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Quotes" };

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <PageIntro kicker="Quotes" title="Home page lines" lede="Quotes describe keeping the notebook. They do not tell anyone what to say." />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <form action={saveTestimonial} className="fields">
        <h2>Add a quote</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Role
          <input name="role" />
        </label>
        <label>
          Quote
          <textarea name="quote" required minLength={12} />
        </label>
        <label>
          Sort
          <input name="sortOrder" type="number" defaultValue={rows.length + 1} />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          Published
        </label>
        <button className="btn" type="submit">Save quote</button>
      </form>
      <div className="stack" style={{ marginTop: "1.5rem" }}>
        {rows.map((row) => (
          <article className="chalk" key={row.id}>
            <form action={saveTestimonial} className="fields">
              <input type="hidden" name="id" value={row.id} />
              <label>
                Name
                <input name="name" defaultValue={row.name} required />
              </label>
              <label>
                Role
                <input name="role" defaultValue={row.role} />
              </label>
              <label>
                Quote
                <textarea name="quote" defaultValue={row.quote} required />
              </label>
              <label>
                Sort
                <input name="sortOrder" type="number" defaultValue={row.sortOrder} />
              </label>
              <label className="check">
                <input type="checkbox" name="published" defaultChecked={row.published} />
                Published
              </label>
              <button className="btn" type="submit">Update</button>
            </form>
            <form action={deleteTestimonial}>
              <input type="hidden" name="id" value={row.id} />
              <label className="check">
                <input type="checkbox" name="confirm" />
                Remove
              </label>
              <button className="btn btn-ghost" type="submit">Delete quote</button>
            </form>
          </article>
        ))}
      </div>
    </div>
  );
}
