import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How the Felt Need desk handles keyboard use, contrast, labels, and reduced motion.",
};

export default function AccessibilityPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Access"
        title="A desk you can operate"
        lede="The two columns stay labeled, the theme can change, and motion stays quiet when you ask for that."
      />
      <p>
        A skip link moves focus to the main content. Buttons and links show a visible focus ring. Form fields have
        labels. The rose column is named I felt. The slate column is named I need. Empty lines say that the line is open,
        so the state is not carried by color alone.
      </p>
      <p>
        Day paper and Night slate change the page colors. Rose remains on the left and slate on the right in both themes.
        If your system asks for reduced motion, smooth scrolling is turned off.
      </p>
      <p>
        The filed sentence is text, not only a badge. Tables include headers. If a view is hard to use, write the desk
        from the contact page and name the screen.
      </p>
    </div>
  );
}
