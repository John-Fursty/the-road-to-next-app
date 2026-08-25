"use client";

import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { CardCompact } from "@/components/card-compact";
import { Skeleton } from "@/components/ui/skeleton";
import { PaginatedData } from "@/types/paginations";
import { CommentWithMetadata } from "../../types";
import { CommentCreateForm } from ".././comment-create-form";
import { CommentList } from "../comments-list";
import { usePaginatedComment } from "./use-paginated-comment";

type CommentsProps = {
  ticketId: string;
  paginatedComments: PaginatedData<CommentWithMetadata>;
  Title: string;
  Description: string;
  Placeholder: string;
  Label: string;
  NoMoreComment: string;
  canCreateComment: boolean;
  isAdmin: boolean;
};

const Comments = ({
  ticketId,
  paginatedComments,
  Title,
  Description,
  Placeholder,
  Label,
  NoMoreComment,
  canCreateComment,
  isAdmin,
}: CommentsProps) => {
  const {
    comments,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    onCreateComment,
    onDeleteComment,
    onDeleteAttachment,
    resetAndRefetch,
    refetch,
  } = usePaginatedComment(ticketId, paginatedComments);

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, inView, isFetchingNextPage]);

  const handleDelete = async () => {
    console.log("Удаление начато");
    await resetAndRefetch();
    console.log("resetAndRefetch завершён");
  };

  return (
    <>
      {canCreateComment ? (
        <CardCompact
          title={Title}
          description={Description}
          content={
            <CommentCreateForm
              ticketId={ticketId}
              onCreateComment={resetAndRefetch}
              placeholder={Placeholder}
              label={Label}
            />
          }
        />
      ) : null}
      <div className="flex flex-col gap-y-2 ml-8">
        <CommentList
          comments={comments}
          onDeleteComment={handleDelete}
          onDeleteAttachment={async () => {
            await resetAndRefetch();
          }}
          isAdmin={isAdmin}
        />

        {isFetchingNextPage && (
          <>
            <div className="flex gap-x-2">
              <Skeleton className="h-20.5 w-full"></Skeleton>
              <Skeleton className="h-10 w-10"></Skeleton>
            </div>
            <div className="flex gap-x-2">
              <Skeleton className="h-20.5 w-full"></Skeleton>
              <Skeleton className="h-10 w-10"></Skeleton>
            </div>
          </>
        )}
      </div>
      <div ref={ref}>
        {!hasNextPage && (
          <p className="text-right text-xs italic">{NoMoreComment}</p>
        )}
      </div>
    </>
  );
};

export { Comments };
