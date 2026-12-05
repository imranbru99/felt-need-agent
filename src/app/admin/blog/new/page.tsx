import { PageIntro } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New post" };

export default async function NewPostPage() {
  await requirePermission("blog.write");
  return (
    <div>
      <PageIntro kicker="Journal" title="New post" lede="Write about the columns and the filing rule. Do not prescribe what someone should say." />
      <PostForm />
    </div>
  );
}
