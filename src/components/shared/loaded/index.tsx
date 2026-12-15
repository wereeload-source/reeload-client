"use client";
import { Alert, Button } from "@heroui/react";
import type { UseQueryResult } from "@tanstack/react-query";
import { PageLoader } from "@/components/shared/reeload-loader";
import { formatErrorMessage, isMissing } from "@/lib/errors";

/**
 * Shows a query's data once it has loaded: the Reeload loader (or the given skeleton) while it loads, a "not found" for a record that
 * does not exist (or is not this person's), and an error with Try again otherwise.
 */
export function Loaded<T>({
  query,
  notFound = "This page could not be found.",
  skeleton,
  children,
}: {
  query: Pick<UseQueryResult<T, Error>, "data" | "error" | "refetch">;
  notFound?: React.ReactNode;
  skeleton?: React.ReactNode;
  children: (data: T) => React.ReactNode;
}) {
  const { data, error, refetch } = query;
  if (error && data === undefined) {
    const missing = isMissing(error);
    return (
      <Alert status={missing ? "default" : "danger"}>
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>{missing ? "Not found" : "Could not load this page"}</Alert.Title>
          <Alert.Description>{missing ? notFound : formatErrorMessage(error)}</Alert.Description>
        </Alert.Content>
        {!missing && (
          <Button size="sm" variant="outline" onPress={() => void refetch()}>
            Try again
          </Button>
        )}
      </Alert>
    );
  }
  if (data === undefined) return <>{skeleton ?? <PageLoader />}</>;
  return <>{children(data)}</>;
}
