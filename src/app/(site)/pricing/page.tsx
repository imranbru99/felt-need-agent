import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Plans",
  description: "Desk sizes for Felt Need. This install describes plans and does not take payment.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Plans"
        title="Desk sizes, written down"
        lede="These figures describe how a household or an office might size the desk. This install has no checkout."
      />
      <div className="grid-3">
        {plans.map((plan) => (
          <article className="chalk" key={plan.id} style={plan.highlighted ? { borderColor: "var(--rose)" } : undefined}>
            <p className="kicker">{plan.highlighted ? "Usual desk" : "Desk size"}</p>
            <h2>{plan.name}</h2>
            <p className="price">
              {plan.price} <span style={{ fontSize: "1rem" }}>{plan.period}</span>
            </p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("|").map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p style={{ marginTop: "1.2rem" }}>
        <Link className="btn" href="/contact">
          Write the desk
        </Link>
      </p>
    </div>
  );
}
