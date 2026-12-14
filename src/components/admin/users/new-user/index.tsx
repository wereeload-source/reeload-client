"use client";
import { UserPlus } from "lucide-react";
import { useState } from "react";
import { SelectInput, TextInput } from "@/components/shared/fields";
import { FormDialog } from "@/components/shared/form-dialog";
import { useCreateUser } from "@/hooks/admin/users/use-create-user";
import { ROLE_LABEL, type Role } from "@/lib/types";
import { issueMessage } from "@/lib/validations";
import { createUserSchema } from "@/lib/validations/users";

const ROLE_OPTIONS = (Object.keys(ROLE_LABEL) as Role[]).map((r) => ({ id: r, label: ROLE_LABEL[r] }));

export function NewUser() {
  const [role, setRole] = useState<Role>("sales");
  const create = useCreateUser();
  return (
    <FormDialog
      trigger="New user"
      icon={UserPlus}
      title="New user"
      description="They sign in with Reeload@123 and must choose their own password before anything else."
      submitLabel="Create user"
      success="User created"
      onSubmit={(form) => {
        const parsed = createUserSchema.safeParse(Object.fromEntries(form));
        if (!parsed.success) throw new Error(issueMessage(parsed.error));
        const { phone, kind, base_city, ...user } = parsed.data;
        return create.mutateAsync({ ...user, phone: phone || null, ...(user.role === "reelmaker" ? { kind, base_city } : {}) });
      }}
    >
      <div className="grid grid-cols-2 gap-3">
        <TextInput name="full_name" label="Full name" isRequired maxLength={120} />
        <TextInput name="phone" label="Phone" type="tel" inputMode="tel" maxLength={20} />
        <TextInput name="email" label="Email" type="email" isRequired className="col-span-2" />
        <SelectInput name="role" label="Role" options={ROLE_OPTIONS} value={role} onChange={(v) => setRole(v as Role)} isRequired />
        {role === "reelmaker" && (
          <>
            <SelectInput
              name="kind"
              label="Type"
              defaultValue="full_time"
              options={[
                { id: "full_time", label: "Full time" },
                { id: "freelance", label: "Freelance" },
              ]}
            />
            <TextInput name="base_city" label="Base city" isRequired className="col-span-2" />
          </>
        )}
      </div>
    </FormDialog>
  );
}
