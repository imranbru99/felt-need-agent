import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/db";
import { enqueueLines, processDueJobs } from "../src/lib/jobs";
import { BOTH_FILLED, LINE_OPEN, sentenceFor } from "../src/lib/lines";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  if (sentenceFor({ felt: "I felt unheard at dinner.", need: "I need ten quiet minutes after work." }) !== BOTH_FILLED) {
    throw new Error("Both non-empty lines must file Both lines are filled.");
  }
  if (sentenceFor({ felt: "I felt quiet on the walk home.", need: "   " }) !== LINE_OPEN) {
    throw new Error("A whitespace need must file One line is still open.");
  }
  if (sentenceFor({ felt: "   ", need: "" }) !== LINE_OPEN) {
    throw new Error("An empty felt line must file One line is still open.");
  }

  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.feltNote.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Felt Need install, including role permissions, account deletion, the bothEnabled flag, and every note.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Office desk. Read notes, run BOTH_LINES, and edit the journal. Cannot edit roles or delete users.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal desk. Write I felt and I need on your own notes.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffPerms = await prisma.rolePermission.findMany({
    where: { roleId: staffRole.id },
    include: { permission: true },
  });
  const staffKeys = new Set(staffPerms.map((row) => row.permission.key));
  if (staffKeys.has("users.delete") || staffKeys.has("roles.write")) {
    throw new Error("Staff must not hold role edit or user delete.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@feltneed.test",
      passwordHash: adminHash,
      name: "Mira Solano",
      phone: "503-555-0174",
      address: "18 Rose Alley",
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@feltneed.test",
      passwordHash: staffHash,
      name: "Ellis Ward",
      phone: "503-555-0181",
      address: "18 Rose Alley",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@feltneed.test",
      passwordHash: userHash,
      name: "Jonah Peck",
      phone: "503-555-0196",
      address: "9 Slate Court",
      roleId: userRole.id,
      notifyOnNote: true,
    },
  });

  const filledNote = await prisma.feltNote.create({
    data: {
      userId: member.id,
      writtenOn: "2026-12-03",
      felt: "I felt unheard at dinner.",
      need: "I need ten quiet minutes after work.",
      sentence: "",
    },
  });
  const openNote = await prisma.feltNote.create({
    data: {
      userId: member.id,
      writtenOn: "2026-12-04",
      felt: "I felt quiet on the walk home.",
      need: "",
      sentence: "",
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Felt Need" },
      { key: "supportEmail", value: "desk@feltneed.test" },
      { key: "deskName", value: "Two-column desk" },
      { key: "bothEnabled", value: "true" },
    ],
  });

  await enqueueLines(admin.id, { noteId: filledNote.id });
  await enqueueLines(admin.id, { noteId: openNote.id });
  const summary = await processDueJobs();
  if (summary.failed) throw new Error("Seeded BOTH_LINES jobs failed.");

  const stored = await prisma.feltNote.findMany({ where: { userId: member.id }, orderBy: { writtenOn: "asc" } });
  if (stored.length !== 2) throw new Error("Seed should keep two notes.");
  const both = stored.find((note) => note.felt === "I felt unheard at dinner.");
  const open = stored.find((note) => note.need.trim() === "" && note.felt.trim() !== "");
  if (!both || both.writtenOn !== "2026-12-03") throw new Error("Missing the note with both lines.");
  if (both.need !== "I need ten quiet minutes after work.") throw new Error("The need line was changed.");
  if (both.sentence !== BOTH_FILLED) throw new Error(`Both-lines note filed "${both.sentence}".`);
  if (!open || open.writtenOn !== "2026-12-04") throw new Error("Missing the note with only I felt.");
  if (open.felt !== "I felt quiet on the walk home.") throw new Error("The felt-only line was changed.");
  if (open.sentence !== LINE_OPEN) throw new Error(`Open note filed "${open.sentence}".`);

  const flag = await prisma.setting.findUnique({ where: { key: "bothEnabled" } });
  if (flag?.value !== "true") throw new Error("bothEnabled should start on.");

  const notices = await prisma.notification.count({ where: { userId: member.id, title: BOTH_FILLED } });
  if (notices < 1) throw new Error("BOTH_LINES should leave a notice when both lines are filled.");

  await enqueueLines(admin.id, { noteId: filledNote.id });

  await prisma.blogPost.createMany({
    data: [
      {
        slug: "two-columns-and-the-gutter",
        title: "Two columns, and the gutter between them",
        excerpt: "Rose holds I felt. Slate holds I need. The space between them is not a place for advice.",
        authorName: "Mira Solano",
        published: true,
        publishedAt: new Date("2026-11-04T15:00:00.000Z"),
        content: article([
          "I started the desk because a single paragraph kept turning into a speech. I would write what I felt, and by the next sentence I was drafting what I thought someone else should hear. The paper split stopped that. The left half is rose. It is labeled I felt. The right half is slate. It is labeled I need.",
          "A note can leave one half blank. That is not a failure of the evening. It is an honest stop. If I only know the feeling, I write the feeling. If I only know the need, I write the need. The other column stays empty until I have words of my own.",
          "Felt Need does not diagnose a relationship. It does not look at the two lines and name a pattern. It does not suggest what someone should say. The columns are a record, and the record is enough.",
          "When I come back the next day, the same two labels are there. I do not have to remember a private code. Rose is still the feeling. Slate is still the need.",
        ]),
      },
      {
        slug: "what-both-lines-files",
        title: "What BOTH_LINES files",
        excerpt: "Both lines with words become Both lines are filled. An empty line becomes One line is still open.",
        authorName: "Mira Solano",
        published: true,
        publishedAt: new Date("2026-11-12T15:00:00.000Z"),
        content: article([
          "The job is named BOTH_LINES because the interesting case is a pair. It trims each field. If I felt and I need both still have characters, it files the sentence Both lines are filled. If either field is empty after that trim, it files One line is still open.",
          "Spaces do not count. A column of blanks is an open line. I learned that the first week, when I hit the space bar to mean I would come back. The job treated it as empty, which was the truth.",
          "bothEnabled is the office flag on the same job. When the flag is on, BOTH_LINES writes the sentence onto the note. When the flag is off, the job records a skip and leaves the stored sentence unchanged. That is useful when you are correcting old notes and you do not want the queue to rewrite them until you say so.",
          "You can run the queue from the office button or with npm run jobs. Both paths call the same worker. A note that still says it is waiting has not been filed, or it was skipped while the flag was off. The sentence is a check of the form. It is not a comment on the people in the note.",
        ]),
      },
      {
        slug: "an-open-line-stays-open",
        title: "An open line stays open",
        excerpt: "A note with only I felt is still a note. The slate column waits without a suggested phrase.",
        authorName: "Ellis Ward",
        published: true,
        publishedAt: new Date("2026-11-20T15:00:00.000Z"),
        content: article([
          "The office sees notes that have one line filled. We do not complete them. The empty column is the writer's, and a staff account is not a second author. One line is still open is the sentence the job files, and then the note sits.",
          "I keep my own desk the same way. Some evenings I can name the feeling and cannot yet name the need. The rose column gets the sentence I have. The slate column stays blank. Later, if I know the need, I edit the note and let BOTH_LINES file again.",
          "Nothing in the product offers a line I might hand to another person. If I want different words, I type them. The desk will not invent them, and it will not tell me that the feeling means something about a relationship.",
          "A week of open lines is a readable week. The pair view shows the blank as This line is open. That phrase describes the column. It is not a prompt for what to write next.",
        ]),
      },
      {
        slug: "trimming-before-the-sentence",
        title: "Trimming before the sentence",
        excerpt: "A draft about spaces, saved for the office until it is ready to publish.",
        authorName: "Ellis Ward",
        published: false,
        publishedAt: new Date("2026-11-28T15:00:00.000Z"),
        content: article([
          "This draft is about the trim. The public posts already say that spaces are empty. I want one more example in the journal before this goes live: a need field that looks occupied in the box and is empty after trim still files One line is still open.",
          "I am leaving it unpublished so the office can read it beside the live posts. The rule itself is already in the job. This page is only an explanation.",
        ]),
      },
    ],
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Leah Ortiz",
        role: "Night baker",
        quote: "I stopped turning one feeling into a speech. The rose column holds what I felt, and I leave the slate column blank when I do not have the need yet.",
        sortOrder: 1,
      },
      {
        name: "Samir Adeyemi",
        role: "Library clerk",
        quote: "The sentence on the note tells me whether both lines have words. It does not tell me what the evening meant.",
        sortOrder: 2,
      },
      {
        name: "Nora Voss",
        role: "Ferry dispatcher",
        quote: "I like that the desk refuses to finish a line for me. An open column stays open until I write it.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Pair",
        price: "$0",
        period: "on this install",
        description: "One person, two columns, and a CSV of their own notes.",
        features: "Your notes only|BOTH_LINES on save|CSV of your lines|Day paper and Night slate",
        highlighted: false,
        sortOrder: 1,
      },
      {
        name: "Desk",
        price: "$12",
        period: "a month, described",
        description: "A household desk with a staff seat that can read notes and run the job.",
        features: "Shared reading|Office job button|Journal drafts|Staff cannot edit roles or delete users",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Office",
        price: "$28",
        period: "a month, described",
        description: "An admin seat for roles, the bothEnabled flag, and the full export.",
        features: "Role permissions|bothEnabled flag|Export every note|Audit trail",
        highlighted: false,
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.create({
    data: {
      name: "Rose and slate mark",
      path: "/icon",
      mime: "image/png",
      note: "The site icon is two halves: rose on the left, slate on the right. It is drawn by the app, not uploaded.",
    },
  });

  await prisma.contactMessage.create({
    data: {
      name: "Jonah Peck",
      email: "user@feltneed.test",
      subject: "The open line on Thursday",
      message: "The Thursday note has a feeling and no need yet. I wanted the office to see that the slate column was left blank on purpose.",
      userId: member.id,
    },
  });
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
