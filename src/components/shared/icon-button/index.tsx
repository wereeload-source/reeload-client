"use client";
import { Button } from "@heroui/react";

export function IconButton({ label, onPress, children }: { label: string; onPress: () => void; children: React.ReactNode }) {
  return (
    <Button isIconOnly size="sm" variant="ghost" aria-label={label} onPress={onPress} className="text-mute2">
      {children}
    </Button>
  );
}
