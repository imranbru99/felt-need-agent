import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Job" };

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: { select: { name: true, email: true } } } });
  if (!job) notFound();
  return (
    <div>
      <PageIntro kicker={job.status} title={job.type} lede={formatStamp(job.createdAt)} />
      <article className="chalk">
        <p>Attempts: {job.attempts}</p>
        <p>Run at: {formatStamp(job.runAt)}</p>
        <p>By: {job.createdBy?.name || "system"}</p>
        <p>Payload: {job.payload}</p>
        {job.result ? <p>Result: {job.result}</p> : null}
        {job.lastError ? <p>Error: {job.lastError}</p> : null}
      </article>
    </div>
  );
}
