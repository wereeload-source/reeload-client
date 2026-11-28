"use client";
import { useMe } from "@/components/auth/session-gate";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { useUsers } from "@/hooks/admin/users/use-users";
import { NewUser } from "./new-user";
import { UsersTable } from "./table";

export function UsersScreen() {
  const me = useMe();
  const users = useUsers();
  return (
    <>
      <PageBar
        title="Users"
        note="Disabled users cannot sign in. Passwords are stored only as secure hashes; nobody, including admins, can read them."
      >
        <NewUser />
      </PageBar>
      <Loaded query={users}>{(list) => <UsersTable users={list} meId={me.id} />}</Loaded>
    </>
  );
}
