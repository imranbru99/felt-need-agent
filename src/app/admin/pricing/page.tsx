import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Plans" };

export default async function PricingAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <PageIntro kicker="Plans" title="Public plan copy" lede="Features are separated with a vertical bar. There is no checkout." />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <form action={savePlan} className="fields">
        <h2>Add a plan</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Price
          <input name="price" defaultValue="$0" />
        </label>
        <label>
          Period
          <input name="period" defaultValue="a month" />
        </label>
        <label>
          Description
          <textarea name="description" required minLength={8} />
        </label>
        <label>
          Features
          <textarea name="features" placeholder="Own notes|CSV of your lines" />
        </label>
        <label>
          Sort
          <input name="sortOrder" type="number" defaultValue={plans.length + 1} />
        </label>
        <label className="check">
          <input type="checkbox" name="highlighted" />
          Highlighted
        </label>
        <button className="btn" type="submit">Save plan</button>
      </form>
      <div className="stack" style={{ marginTop: "1.5rem" }}>
        {plans.map((plan) => (
          <article className="chalk" key={plan.id}>
            <form action={savePlan} className="fields">
              <input type="hidden" name="id" value={plan.id} />
              <label>
                Name
                <input name="name" defaultValue={plan.name} required />
              </label>
              <label>
                Price
                <input name="price" defaultValue={plan.price} />
              </label>
              <label>
                Period
                <input name="period" defaultValue={plan.period} />
              </label>
              <label>
                Description
                <textarea name="description" defaultValue={plan.description} required />
              </label>
              <label>
                Features
                <textarea name="features" defaultValue={plan.features} />
              </label>
              <label>
                Sort
                <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
              </label>
              <label className="check">
                <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
                Highlighted
              </label>
              <button className="btn" type="submit">Update</button>
            </form>
            <form action={deletePlan}>
              <input type="hidden" name="id" value={plan.id} />
              <label className="check">
                <input type="checkbox" name="confirm" />
                Remove
              </label>
              <button className="btn btn-ghost" type="submit">Delete plan</button>
            </form>
          </article>
        ))}
      </div>
    </div>
  );
}
