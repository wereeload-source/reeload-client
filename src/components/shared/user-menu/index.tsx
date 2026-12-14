"use client";
import { Avatar, Button, Dropdown, Header, Label, Separator } from "@heroui/react";
import { ChevronUp, Clock3, LogOut, Settings, UserCog, UserRound } from "lucide-react";
import { useSignOut } from "@/hooks/auth/session/use-sign-out";
import { initials } from "@/lib/format";
import { ROLE_LABEL, type Role } from "@/lib/types";

type Me = { full_name: string; email: string; role: Role };

/** Links that belong to each role's own menu, beside "My account". */
const EXTRA: Partial<Record<Role, { id: string; href: string; label: string; icon: typeof Settings }[]>> = {
  admin: [
    { id: "users", href: "/users", label: "Users", icon: UserCog },
    { id: "settings", href: "/settings", label: "Settings", icon: Settings },
  ],
  reelmaker: [{ id: "hours", href: "/m/hours", label: "My hours", icon: Clock3 }],
};

/**
 * The signed-in person's details, their pages and Sign out. An avatar in the header, or (`card`) the
 * name-and-role block at the foot of the sidebar.
 */
export function UserMenu({ me, dark, variant = "avatar" }: { me: Me; dark?: boolean; variant?: "avatar" | "card" }) {
  const signOut = useSignOut();
  const account = me.role === "reelmaker" ? "/m/account" : "/account";
  const card = variant === "card";
  const darkStates = "hover:bg-white/10 data-[pressed=true]:bg-white/10 aria-expanded:bg-white/10 data-[focus-visible=true]:bg-white/10";
  return (
    <Dropdown>
      <Button
        isIconOnly={!card}
        variant="ghost"
        aria-label={`Account menu for ${me.full_name}`}
        className={
          card
            ? "h-14 w-full justify-start gap-2.5 rounded-lg bg-brand-950 px-2.5 text-left hover:bg-brand-950/80 aria-expanded:bg-brand-950/80 data-[pressed=true]:bg-brand-950/80"
            : `size-11 rounded-full ${dark ? darkStates : ""}`
        }
      >
        <Avatar size="sm" color="accent">
          <Avatar.Fallback>{initials(me.full_name)}</Avatar.Fallback>
        </Avatar>
        {card && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-white">{me.full_name}</span>
              <span className="block truncate text-xs font-normal text-brand-300">{ROLE_LABEL[me.role]}</span>
            </span>
            <ChevronUp aria-hidden className="size-4 text-brand-300" />
          </>
        )}
      </Button>
      <Dropdown.Popover placement={card ? "top start" : "bottom end"} className="min-w-60">
        <Dropdown.Menu
          aria-label="Account"
          onAction={(key) => {
            if (key === "signout") void signOut();
          }}
        >
          <Dropdown.Section>
            <Header className="px-2 pb-1 pt-1.5">
              <div className="text-sm font-semibold text-ink">{me.full_name}</div>
              <div className="truncate text-xs font-normal text-mute">{me.email}</div>
              <div className="mt-0.5 text-xs font-normal text-mute">{ROLE_LABEL[me.role]}</div>
            </Header>
          </Dropdown.Section>
          <Separator />
          <Dropdown.Section>
            <Dropdown.Item id="account" href={account} textValue="My account">
              <UserRound aria-hidden className="size-4" />
              <Label>My account</Label>
            </Dropdown.Item>
            {(EXTRA[me.role] ?? []).map((l) => (
              <Dropdown.Item key={l.id} id={l.id} href={l.href} textValue={l.label}>
                <l.icon aria-hidden className="size-4" />
                <Label>{l.label}</Label>
              </Dropdown.Item>
            ))}
          </Dropdown.Section>
          <Separator />
          <Dropdown.Item id="signout" textValue="Sign out" variant="danger">
            <LogOut aria-hidden className="size-4" />
            <Label>Sign out</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
