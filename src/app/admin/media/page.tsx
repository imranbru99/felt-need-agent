import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Media register" };

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <PageIntro
        kicker="Media"
        title="Register"
        lede="This is a list of marks already on the site. There is no upload."
      />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <form action={saveMedia} className="fields">
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Path
          <input name="path" required placeholder="/icon" />
        </label>
        <label>
          MIME
          <input name="mime" defaultValue="image/png" />
        </label>
        <label>
          Note
          <input name="note" />
        </label>
        <button className="btn" type="submit">Save row</button>
      </form>
      <div className="stack" style={{ marginTop: "1.5rem" }}>
        {rows.map((row) => (
          <article className="chalk" key={row.id}>
            <form action={saveMedia} className="fields">
              <input type="hidden" name="id" value={row.id} />
              <label>
                Name
                <input name="name" defaultValue={row.name} required />
              </label>
              <label>
                Path
                <input name="path" defaultValue={row.path} required />
              </label>
              <label>
                MIME
                <input name="mime" defaultValue={row.mime} />
              </label>
              <label>
                Note
                <input name="note" defaultValue={row.note} />
              </label>
              <button className="btn" type="submit">Update</button>
            </form>
            <form action={deleteMedia}>
              <input type="hidden" name="id" value={row.id} />
              <label className="check">
                <input type="checkbox" name="confirm" />
                Remove
              </label>
              <button className="btn btn-ghost" type="submit">Delete row</button>
            </form>
          </article>
        ))}
      </div>
    </div>
  );
}
