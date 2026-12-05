import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp, one } from "@/lib/format";
import { BOTH_FILLED, LINE_OPEN } from "@/lib/lines";
import { enqueueLinesJob, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; processed?: string; completed?: string; failed?: string }>;
}) {
  await requirePermission("jobs.read");
  const query = await searchParams;
  const [jobs, people] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 50, include: { createdBy: { select: { name: true } } } }),
    prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" }, select: { id: true, name: true, email: true } }),
  ]);
  return (
    <div>
      <PageIntro
        kicker="Jobs"
        title="BOTH_LINES"
        lede={`Run due jobs here or with npm run jobs. The job files “${BOTH_FILLED}” when both lines are non-empty after trimming, and “${LINE_OPEN}” when either line is empty.`}
      />
      <Flash
        saved={one(query.saved)}
        error={one(query.error)}
        processed={one(query.processed)}
        completed={one(query.completed)}
        failed={one(query.failed)}
      />
      <form action={processJobs} className="chalk">
        <p>This button and npm run jobs call the same worker.</p>
        <button className="btn" type="submit">Run due jobs</button>
      </form>
      <form action={enqueueLinesJob} className="fields" style={{ marginTop: "1rem" }}>
        <label>
          Person
          <select name="userId" defaultValue="">
            <option value="">Choose a person for every note</option>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} ({person.email})
              </option>
            ))}
          </select>
        </label>
        <label>
          Or one note id
          <input name="noteId" placeholder="Paste a note id to file that note only" />
        </label>
        <button className="btn btn-slate" type="submit">Queue BOTH_LINES</button>
      </form>
      <div className="table-wrap" style={{ marginTop: "1rem" }}>
        <table className="data">
          <thead>
            <tr>
              <th>When</th>
              <th>Type</th>
              <th>Status</th>
              <th>By</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td><Link href={`/admin/jobs/${job.id}`}>{formatStamp(job.createdAt)}</Link></td>
                <td>{job.type}</td>
                <td>{job.status}</td>
                <td>{job.createdBy?.name || "system"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
