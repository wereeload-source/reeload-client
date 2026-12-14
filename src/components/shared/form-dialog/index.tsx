"use client";
import { Alert, Button, Form, Modal, toast } from "@heroui/react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import { formatErrorMessage } from "@/lib/errors";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "outline" | "ghost" | "danger" | "danger-soft";

/** Thrown by a form that already shows its problems under its own fields: the dialog just stays open. */
export class InvalidFields extends Error {}

type ModalProps = {
  title: string;
  description?: React.ReactNode;
  submitLabel?: string;
  success?: string;
  onSubmit: (form: FormData) => Promise<unknown>;
  children: React.ReactNode;
  submitDisabled?: boolean;
  width?: string;
  /** A second way to submit, shown before the main button. The form carries `intent`. */
  also?: { label: string; intent: string };
  /** The `intent` the main button sends. */
  intent?: string;
  /** Red for a step that takes something back. */
  submitVariant?: "primary" | "danger";
};

/**
 * A small form in a dialog, opened by whoever owns `open`. `onSubmit` gets the form's data and either
 * finishes (the dialog closes, a toast confirms and the page reloads its data) or throws (the error is
 * shown in the dialog and nothing closes, so the user can fix it).
 */
export function FormModal({
  open,
  onOpenChange,
  title,
  description,
  submitLabel = "Save",
  success,
  onSubmit,
  children,
  submitDisabled,
  width = "sm:max-w-[460px]",
  also,
  intent,
  submitVariant = "primary",
}: ModalProps & { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const change = (next: boolean) => {
    if (pending) return;
    setError(null);
    onOpenChange(next);
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);
    try {
      await onSubmit(new FormData(e.currentTarget, (e.nativeEvent as SubmitEvent).submitter));
      onOpenChange(false);
      if (success) toast.success(success);
    } catch (err) {
      if (!(err instanceof InvalidFields)) setError(formatErrorMessage(err));
    } finally {
      setPending(false);
    }
  }

  return (
    <Modal.Backdrop isOpen={open} onOpenChange={change}>
      <Modal.Container>
        <Modal.Dialog className={width}>
          <Modal.CloseTrigger />
          <Form onSubmit={submit}>
            <Modal.Header>
              <Modal.Heading>{title}</Modal.Heading>
              {description && <div className="text-sm text-mute">{description}</div>}
            </Modal.Header>
            <Modal.Body className="grid gap-3">
              {children}
              {error && (
                <Alert status="danger">
                  <Alert.Indicator />
                  <Alert.Content>
                    <Alert.Description>{error}</Alert.Description>
                  </Alert.Content>
                </Alert>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="tertiary" onPress={() => change(false)} isDisabled={pending}>
                Cancel
              </Button>
              {also && (
                <Button type="submit" name="intent" value={also.intent} variant="outline" isDisabled={pending || submitDisabled}>
                  {also.label}
                </Button>
              )}
              <Button
                type="submit"
                name={intent ? "intent" : undefined}
                value={intent}
                variant={submitVariant}
                isPending={pending}
                isDisabled={submitDisabled}
              >
                {pending ? "Saving…" : submitLabel}
              </Button>
            </Modal.Footer>
          </Form>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}

/** A button that opens a FormModal. */
export function FormDialog({
  trigger,
  icon: Icon,
  variant = "primary",
  size = "md",
  isDisabled,
  className,
  fullWidth,
  onOpen,
  ...modal
}: ModalProps & {
  /** Runs each time the dialog is opened, to clear what was typed last time. */
  onOpen?: () => void;
  trigger: string;
  icon?: LucideIcon;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  isDisabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Modal>
      <Button
        variant={variant}
        size={size}
        isDisabled={isDisabled}
        className={className}
        fullWidth={fullWidth}
        onPress={() => {
          onOpen?.();
          setOpen(true);
        }}
      >
        {Icon && <Icon aria-hidden className="size-4" />}
        {trigger}
      </Button>
      <FormModal open={open} onOpenChange={setOpen} {...modal} />
    </Modal>
  );
}
