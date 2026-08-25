"use server";

import { getAuth } from "@/features/auth/queries/get-auth";
import { isOwner } from "@/features/auth/utils/is-owner";
import { prisma } from "@/lib/prisma";

type getCommentsProps = {
  ticketId: string;
  cursor?: string;
  reset?: boolean;
};

export const getComments = async ({
  ticketId,
  cursor,
  reset = false,
}: getCommentsProps) => {
  const { user } = await getAuth();

  const where = {
    ticketId,
    ...(reset ? {} : { id: { lt: cursor } }),
  };

  const take = 2;

  const [comments, count] = await prisma.$transaction([
    prisma.comment.findMany({
      where,
      take: take + 1,
      include: {
        user: {
          select: {
            username: true,
          },
        },
        attachments: true,
      },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    }),
    prisma.comment.count({
      where: { ticketId },
    }),
  ]);

  const hasNextPage = comments.length > take;
  const finalComments = hasNextPage ? comments.slice(0, -1) : comments;

  return {
    list: finalComments.map((comment) => ({
      ...comment,
      isOwner: isOwner(user, comment),
    })),
    metadata: {
      count,
      hasNextPage,
      cursor: finalComments.at(-1)?.id,
    },
  };
};
