import { ResetPassword, ToggleUser } from "@/components/admin/users/row-actions";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { Chip, Panel, Person, type Tone } from "@/components/ui";
import { ROLE_LABEL, type Role, type UserRow } from "@/lib/types";

const ROLE_TONE: Record<Role, Tone> = { admin: "bad", sales: "info", ops: "warn", accounts: "neutral", reelmaker: "ok" };

/** Everyone who can sign in, with reset-password and enable / disable (not on your own row). */
export function UsersTable({ users, meId }: { users: UserRow[]; meId: string }) {
  return (
    <Panel>
      <DataTable
        label="Users"
        minWidth={760}
        columns={[
          { label: "Name" },
          { label: "Role" },
          { label: "Phone" },
          { label: "Status" },
          { label: "Actions", hidden: true, align: "end" },
        ]}
      >
        {users.map((u) => (
          <Row key={u.id}>
            <Cell>
              <Person name={u.full_name} sub={`${u.email}${u.base_city ? ` · ${u.base_city}` : ""}`} />
            </Cell>
            <Cell>
              <Chip tone={ROLE_TONE[u.role]}>{ROLE_LABEL[u.role]}</Chip>
            </Cell>
            <Cell className="font-mono text-[13px]">{u.phone}</Cell>
            <Cell>{u.active ? <Chip tone="ok">Active</Chip> : <Chip>Disabled</Chip>}</Cell>
            <Cell className="text-right">
              {u.id !== meId && (
                <div className="flex justify-end gap-1.5">
                  <ResetPassword id={u.id} name={u.full_name} />
                  <ToggleUser id={u.id} name={u.full_name} active={u.active} />
                </div>
              )}
            </Cell>
          </Row>
        ))}
      </DataTable>
    </Panel>
  );
}
