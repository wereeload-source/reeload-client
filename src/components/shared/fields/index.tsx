"use client";
import {
  Button,
  Checkbox,
  ComboBox,
  Description,
  FieldError,
  Input,
  InputGroup,
  Label,
  ListBox,
  Radio,
  RadioGroup,
  Select,
  TextArea,
  TextField,
} from "@heroui/react";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

type Common = { name: string; label: string; description?: string; isRequired?: boolean; className?: string; error?: string };

export function TextInput({
  name,
  label,
  description,
  isRequired,
  className,
  inputClassName,
  error,
  prefix,
  type = "text",
  defaultValue,
  value,
  onChange,
  placeholder,
  inputMode,
  autoComplete,
  minLength,
  maxLength,
  min,
  max,
  step,
}: Common & {
  inputClassName?: string;
  /** Shown inside the box before the value, such as "+91" or "₹". */
  prefix?: string;
  type?: "text" | "email" | "password" | "tel" | "url" | "number" | "date" | "time" | "datetime-local";
  defaultValue?: string;
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  minLength?: number;
  maxLength?: number;
  min?: number | string;
  max?: number | string;
  step?: number | string;
}) {
  const input = { placeholder, inputMode, autoComplete, minLength, maxLength, min, max, step };
  // A password field gets an eye button that shows what was typed.
  const secret = type === "password";
  const [shown, setShown] = useState(false);
  return (
    <TextField
      name={name}
      type={secret && shown ? "text" : type}
      isRequired={isRequired}
      isInvalid={!!error}
      defaultValue={defaultValue}
      value={value}
      onChange={onChange}
      className={className ?? "w-full"}
    >
      <Label>{label}</Label>
      {prefix || secret ? (
        <InputGroup>
          {prefix && <InputGroup.Prefix className="text-mute">{prefix}</InputGroup.Prefix>}
          <InputGroup.Input {...input} className={`w-full min-w-0 ${inputClassName ?? ""}`} />
          {secret && (
            <InputGroup.Suffix className="border-0 px-1">
              <Button
                isIconOnly
                size="sm"
                variant="ghost"
                aria-label={shown ? "Hide password" : "Show password"}
                aria-pressed={shown}
                onPress={() => setShown((s) => !s)}
                className="size-8 min-w-8 text-mute hover:text-ink"
              >
                {shown ? <EyeOff aria-hidden className="size-4" /> : <Eye aria-hidden className="size-4" />}
              </Button>
            </InputGroup.Suffix>
          )}
        </InputGroup>
      ) : (
        <Input {...input} className={inputClassName} />
      )}
      {error ? <FieldError>{error}</FieldError> : description && <Description>{description}</Description>}
    </TextField>
  );
}

export function TextAreaInput({
  name,
  label,
  description,
  isRequired,
  className,
  rows = 3,
  defaultValue,
  value,
  onChange,
  maxLength,
  error,
}: Common & { rows?: number; defaultValue?: string; value?: string; onChange?: (v: string) => void; maxLength?: number }) {
  return (
    <TextField
      name={name}
      isRequired={isRequired}
      isInvalid={!!error}
      defaultValue={defaultValue}
      value={value}
      onChange={onChange}
      className={className ?? "w-full"}
    >
      <Label>{label}</Label>
      <TextArea rows={rows} maxLength={maxLength} />
      {error ? <FieldError>{error}</FieldError> : description && <Description>{description}</Description>}
    </TextField>
  );
}

export function SelectInput({
  name,
  label,
  description,
  isRequired,
  className,
  options,
  defaultValue,
  value,
  onChange,
  error,
}: Common & {
  options: { id: string; label: string }[];
  defaultValue?: string;
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <Select
      name={name}
      isRequired={isRequired}
      isInvalid={!!error}
      className={className ?? "w-full"}
      defaultSelectedKey={defaultValue}
      selectedKey={value}
      onSelectionChange={(k) => onChange?.(String(k))}
      placeholder="Choose…"
    >
      <Label>{label}</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      {error ? <FieldError>{error}</FieldError> : description && <Description>{description}</Description>}
      <Select.Popover>
        <ListBox>
          {options.map((o) => (
            <ListBox.Item key={o.id} id={o.id} textValue={o.label}>
              {o.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}

export function CheckInput({
  name,
  label,
  isSelected,
  onChange,
  defaultSelected,
  className,
  description,
  error,
}: {
  name: string;
  label: string;
  isSelected?: boolean;
  onChange?: (v: boolean) => void;
  defaultSelected?: boolean;
  className?: string;
  description?: string;
  error?: string;
}) {
  return (
    <div className={`flex flex-col gap-1 ${className ?? ""}`}>
      <Checkbox name={name} value="on" isSelected={isSelected} defaultSelected={defaultSelected} onChange={onChange} isInvalid={!!error}>
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          {label}
        </Checkbox.Content>
      </Checkbox>
      {(error || description) && (
        <p className={`m-0 pl-7 text-xs leading-4 ${error ? "text-badt" : "text-mute"}`}>{error ?? description}</p>
      )}
    </div>
  );
}

const CHOICE = {
  inline: { group: "flex flex-row flex-wrap gap-x-5 gap-y-2", item: "m-0", content: "items-start gap-2" },
  segmented: {
    group: "grid auto-cols-fr grid-flow-col gap-0 overflow-hidden rounded-md border border-line",
    item: "m-0 px-3 py-2 text-[13px] font-medium data-[selected=true]:bg-brand data-[selected=true]:[&_span]:text-white",
    content: "w-full justify-center gap-0 text-center",
  },
  cards: {
    group: "flex flex-col gap-2",
    item: "m-0 rounded-lg border border-line p-3 data-[selected=true]:border-brand-700 data-[selected=true]:bg-infos",
    content: "items-start gap-2",
  },
} as const;

/** One of a few fixed answers: plain radios, a segmented bar, or cards with a line of explanation each. */
export function ChoiceInput({
  name,
  label,
  options,
  variant = "inline",
  defaultValue,
  value,
  onChange,
}: {
  name: string;
  label: string;
  options: { id: string; label: string; description?: string }[];
  variant?: keyof typeof CHOICE;
  defaultValue?: string;
  value?: string;
  onChange?: (v: string) => void;
}) {
  const look = CHOICE[variant];
  return (
    <RadioGroup name={name} defaultValue={defaultValue} value={value} onChange={onChange} className="w-full gap-1.5">
      <Label>{label}</Label>
      <div className={look.group}>
        {options.map((o) => (
          <Radio key={o.id} value={o.id} className={look.item}>
            <Radio.Content className={look.content}>
              <Radio.Control className={variant === "segmented" ? "sr-only" : "mt-0.5"}>
                <Radio.Indicator />
              </Radio.Control>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span>{o.label}</span>
                {o.description && <span className="text-xs font-normal leading-4 text-mute">{o.description}</span>}
              </span>
            </Radio.Content>
          </Radio>
        ))}
      </div>
    </RadioGroup>
  );
}

/** A text box that also suggests known values. Typing something new is allowed. */
export function ComboInput({
  name,
  label,
  options,
  value,
  onChange,
  onPick,
  isRequired,
  maxLength,
  error,
  className,
}: Common & {
  options: { id: string; label: string; description?: string }[];
  value: string;
  onChange: (text: string) => void;
  /** A suggestion was chosen from the list. */
  onPick: (id: string) => void;
  maxLength?: number;
}) {
  return (
    <ComboBox
      name={name}
      allowsCustomValue
      menuTrigger="focus"
      isRequired={isRequired}
      isInvalid={!!error}
      inputValue={value}
      onInputChange={onChange}
      onSelectionChange={(key) => key !== null && onPick(String(key))}
      className={className ?? "w-full"}
    >
      <Label>{label}</Label>
      <ComboBox.InputGroup>
        <Input maxLength={maxLength} />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      {error && <FieldError>{error}</FieldError>}
      <ComboBox.Popover>
        <ListBox>
          {options.map((o) => (
            <ListBox.Item key={o.id} id={o.id} textValue={o.label}>
              <span className="flex flex-col">
                <span>{o.label}</span>
                {o.description && <span className="text-xs text-mute">{o.description}</span>}
              </span>
            </ListBox.Item>
          ))}
        </ListBox>
      </ComboBox.Popover>
    </ComboBox>
  );
}
