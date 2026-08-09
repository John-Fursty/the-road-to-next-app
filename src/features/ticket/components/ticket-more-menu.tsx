"use client";

import { LucideTrash } from "lucide-react";
import { toast } from "sonner";
import { useConfirmDialog } from "@/components/confirm-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TICKET_ICONS, useTicketStatusLabels } from "@/features/constants";
import { TicketStatus } from "@/generated/prisma/client";
import { deleteTicket } from "../actions/delete-ticket";
import { updateTicketStatus } from "../actions/update-ticket-status";
import { TicketWithMetadata } from "../types";

type TicketMoreMenuProps = {
  ticket: TicketWithMetadata;
  trigger: React.ReactNode;
  deleteSpan: string;
  toastUpdating: string;
  title: string;
  description: string;
  toastDeleting: string;
  cancelButton: string;
  submitButton: string;
};

const TicketMoreMenu = ({
  ticket,
  trigger,
  deleteSpan,
  toastUpdating,
  title,
  description,
  toastDeleting,
  cancelButton,
  submitButton,
}: TicketMoreMenuProps) => {
  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteTicket.bind(null, ticket.id),
    trigger: (
      <DropdownMenuItem disabled={!ticket.permission.canDeleteTicket}>
        <LucideTrash className="h-4 w-4" />
        <span className="mt-1">{deleteSpan}</span>
      </DropdownMenuItem>
    ),
    title,
    description,
    toastDeleting,
    cancelButton,
    submitButton,
  });

  const handleUpdateTicketStatus = async (value: string) => {
    const promise = updateTicketStatus(ticket.id, value as TicketStatus);

    toast.promise(promise, {
      loading: toastUpdating,
    });

    const result = await promise;

    if (result.status === "SUCCESS") {
      toast.error(result.message);
    } else if (result.status === "ERROR") {
      toast.success(result.message);
    }
  };

  const getStatusLabels = useTicketStatusLabels();

  const ticketStatusRadioGroupItems = (
    <DropdownMenuRadioGroup
      value={ticket.status}
      onValueChange={handleUpdateTicketStatus}
    >
      {(Object.keys(TICKET_ICONS) as Array<TicketStatus>).map((key) => (
        <DropdownMenuRadioItem key={key} value={key}>
          {getStatusLabels(key)}
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  );

  return (
    <>
      {deleteDialog}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>

        <DropdownMenuContent className="w-56" side="right">
          {ticketStatusRadioGroupItems}
          <DropdownMenuSeparator />
          {deleteButton}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export { TicketMoreMenu };
