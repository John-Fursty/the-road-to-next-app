import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { PaginatedData } from "@/types/paginations";
import { getComments } from "../../queries/get-comments";
import { CommentWithMetadata } from "../../types";

export const usePaginatedComment = (
  ticketId: string,
  paginatedComments: PaginatedData<CommentWithMetadata>,
) => {
  const queryKey = ["comments", ticketId];
  const queryClient = useQueryClient();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, refetch } =
    useInfiniteQuery({
      queryKey,
      queryFn: ({ pageParam }) => getComments({ ticketId, cursor: pageParam }),
      initialPageParam: undefined as string | undefined,
      getNextPageParam: (lastPage) =>
        lastPage.metadata.hasNextPage ? lastPage.metadata.cursor : undefined,
      initialData: {
        pages: [
          {
            list: paginatedComments.list,
            metadata: paginatedComments.metadata,
          },
        ],
        pageParams: [],
      },
    });

  const comments = data.pages.flatMap((page) => page.list);

  const resetAndRefetch = async () => {
    const freshData = await getComments({ ticketId, reset: true });
    queryClient.setQueryData(queryKey, {
      pages: [
        {
          list: freshData.list,
          metadata: freshData.metadata,
        },
      ],
      pageParams: [undefined],
    });
  };

  const invalidate = () => queryClient.invalidateQueries({ queryKey });

  return {
    comments,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    onCreateComment: invalidate,
    onDeleteComment: invalidate,
    onCreateAttachment: invalidate,
    onDeleteAttachment: invalidate,
    refetch,
    resetAndRefetch,
  };
};
