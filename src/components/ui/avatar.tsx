import { Avatar as HeroAvatar } from "@heroui/react";
import { initials } from "@/lib/format";

/** Initials in a soft accent circle, hidden from screen readers (the name is always written beside it). */
export function Avatar({ name, size = "sm" }: { name: string; size?: "sm" | "md" | "lg" }) {
  return (
    <HeroAvatar size={size} color="accent" variant="soft" aria-hidden>
      <HeroAvatar.Fallback>{initials(name)}</HeroAvatar.Fallback>
    </HeroAvatar>
  );
}
