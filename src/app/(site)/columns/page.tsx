import type { Metadata } from "next";
import { PageIntro, TwoLines } from "@/components/bits";
import { COLUMNS } from "@/lib/lines";

export const metadata: Metadata = {
  title: "Columns",
  description: "The Felt Need page is two columns: rose on the left for I felt, slate on the right for I need.",
};

export default function ColumnsPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Columns"
        title="Rose on the left. Slate on the right."
        lede="The palette is the form. The feeling stays in rose. The need stays in slate. They are not mixed into one paragraph."
      />
      <TwoLines felt="A feeling, in the words you choose." need="A need, in the words you choose." />
      <div className="grid-2" style={{ marginTop: "1.4rem" }}>
        {COLUMNS.map((column) => (
          <article className="chalk" key={column.key}>
            <p className="kicker">{column.side}</p>
            <h2>{column.label}</h2>
            <p>{column.hint}</p>
          </article>
        ))}
      </div>
      <p className="lede" style={{ marginTop: "1.2rem" }}>
        Dark mode keeps the same split. The left column stays rose. The right column stays slate. The toggle is labeled
        Day paper and Night slate.
      </p>
    </div>
  );
}
