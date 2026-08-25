"use client";

import {
  cloneElement,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";
import { useActionFeedback } from "./form/hooks/use-action-feedback";
import { ActionState, EMPTY_ACTION_STATE } from "./form/utils/to-action-state";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { LucideLoaderCircle } from "lucide-react";

type UseConfirmDialogProps = {
  title: string;
  description: string;
  toastDeleting: string;
  cancelButton: string;
  submitButton: string;
  action: () => Promise<ActionState>;
  trigger:
    | React.ReactElement<{ onClick?: () => void }>
    | ((isPending: boolean) => React.ReactElement<{ onClick?: () => void }>);
  onSuccess?: (actionState: ActionState) => void;
  renderContent?: (props: { isPending: boolean }) => React.ReactNode;
  children?: (props: { isPending: boolean }) => React.ReactNode;
};

const useConfirmDialog = ({
  title,
  description,
  toastDeleting,
  cancelButton,
  submitButton,
  action,
  trigger,
  onSuccess,
  renderContent,
  children,
}: UseConfirmDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const [actionState, formAction, isPending] = useActionState(
    action,
    EMPTY_ACTION_STATE,
  );

  const dialogTrigger = cloneElement(
    typeof trigger === "function" ? trigger(isPending) : trigger,
    {
      onClick: () => setIsOpen((state) => !state),
    },
  );

  const toastRef = useRef<string | number | null>(null);

  useEffect(() => {
    if (isPending) {
      toastRef.current = toast.loading(toastDeleting);
    } else if (toastRef.current) {
      toast.dismiss(toastRef.current);
    }

    return () => {
      if (toastRef.current) {
        toast.dismiss(toastRef.current);
      }
    };
  }, [isPending, toastDeleting]);

  useActionFeedback(actionState, {
    onSuccess: ({ actionState }) => {
      if (actionState.message) {
        toast.success(actionState.message);
        if (onSuccess) {
          onSuccess(actionState);
        }
      }
    },
    onError: ({ actionState }) => {
      if (actionState.message) {
        toast.error(actionState.message);
      }
    },
  });

  const content = renderContent || children;
  const customContent = content ? content({ isPending }) : null;

  const dialog = (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description ? (
            <AlertDialogDescription>{description}</AlertDialogDescription>
          ) : null}
        </AlertDialogHeader>

        {customContent && <div>{customContent}</div>}

        <AlertDialogFooter>
          <AlertDialogCancel>{cancelButton}</AlertDialogCancel>
          <AlertDialogAction asChild>
            <form action={formAction}>
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <LucideLoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    {submitButton}
                  </>
                ) : (
                  submitButton
                )}
              </Button>
            </form>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );

  return [dialogTrigger, dialog];
};

export { useConfirmDialog };
