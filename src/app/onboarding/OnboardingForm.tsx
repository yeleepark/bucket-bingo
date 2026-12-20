"use client";

import { useActionState } from "react";
import { Button, TextField } from "@/components";
import type { FormState } from "./actions";

type Props = {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  name: string;
  label: string;
  submit: string;
  maxLength: number;
  placeholder?: string;
  variant?: "primary" | "secondary";
  inputClassName?: string;
};

/** 입력칸 하나와 버튼 하나로 된 폼. 실패하면 입력값을 남기고 오류를 보여 준다. */
export function OnboardingForm({
  action,
  submit,
  variant,
  inputClassName,
  ...field
}: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className="mx-5 flex flex-col gap-3">
      <TextField
        {...field}
        key={state.value}
        defaultValue={state.value}
        error={state.error}
        className={inputClassName}
        autoComplete="off"
        required
      />
      <Button type="submit" variant={variant} disabled={pending}>
        {pending ? "잠시만요" : submit}
      </Button>
    </form>
  );
}
