import "dotenv/config";
import { hash } from "@node-rs/argon2";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DIRECT_URL });
const prisma = new PrismaClient({
  adapter,
  omit: { user: { passwordHash: true } },
});

const users = [
  {
    username: "admin",
    email: "admin@admin.com",
    emailVerified: true,
  },
  {
    username: "user",
    email: "volynetsyan@gmail.com",
    emailVerified: true,
  },
];

const tickets = [
  {
    title: "Матэрыял 1",
    content: "Гэта першы матэрыял з базы даных",
    status: "DONE" as const,
    deadline: "2026-05-07",
    commentsEnabled: true,
  },
  {
    title: "Матэрыял 2",
    content: "Гэта другі матэрыял з базы даных",
    status: "OPEN" as const,
    deadline: "2026-05-07",
    commentsEnabled: false,
  },
  {
    title: "Матэрыял 3",
    content: "Гэта трэці матэрыял з базы даных",
    status: "IN_PROGRESS" as const,
    deadline: "2026-05-07",
    commentsEnabled: true,
  },
];

const comments = [
  { content: "Першы каментар з базы даных" },
  { content: "Другі каментар з базы даных" },
  { content: "Трэці каментар з базы даных" },
];

const seed = async () => {
  const t0 = performance.now();
  console.log("ЗАПАЎНЕННЕ БД: Пачатак ...");

  await prisma.comment.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.user.deleteMany();
  await prisma.organization.deleteMany();
  await prisma.membership.deleteMany();

  const dbOrganization = await prisma.organization.create({
    data: {
      name: "Арганізацыя 1",
    },
  });

  const passwordHash = await hash("geheimnisilovedasha");

  const dbUsers = await prisma.user.createManyAndReturn({
    data: users.map((user) => ({
      ...user,
      passwordHash,
    })),
  });

  await prisma.membership.createMany({
    data: [
      {
        userId: dbUsers[0].id,
        organizationId: dbOrganization.id,
        isActive: true,
        membershipRole: "HEADADMIN",
      },
      {
        userId: dbUsers[1].id,
        organizationId: dbOrganization.id,
        isActive: true,
        membershipRole: "MEMBER",
      },
    ],
  });

  const dbTickets = await prisma.ticket.createManyAndReturn({
    data: tickets.map((ticket) => ({
      ...ticket,
      userId: dbUsers[0].id,
      organizationId: dbOrganization.id,
    })),
  });

  await prisma.comment.createMany({
    data: comments.map((comment) => ({
      ...comment,
      userId: dbUsers[1].id,
      ticketId: dbTickets[0].id,
    })),
  });

  const t1 = performance.now();
  console.log(`ЗАПАЎНЕННЕ БД: Скончана (${t1 - t0}мс)`);
};

seed();
