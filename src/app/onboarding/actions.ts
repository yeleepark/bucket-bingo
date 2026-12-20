"use server";

import { redirect } from "next/navigation";
import { defaultSeason } from "@/lib/season";
import { createClient } from "@/lib/supabase/server";
import { getViewer } from "@/lib/viewer";

export type FormState = { error?: string; value?: string };

const RETRY = "저장하지 못했어요. 잠시 후 다시 시도해 주세요.";
const UNIQUE_VIOLATION = "23505";

function read(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim();
}

export async function saveNickname(_: FormState, form: FormData): Promise<FormState> {
  const nickname = read(form, "nickname");
  if (nickname.length < 1 || nickname.length > 12) {
    return { error: "닉네임은 1~12자로 적어 주세요.", value: nickname };
  }
  const { id } = await getViewer();
  const supabase = await createClient();
  const { error } = await supabase.from("profiles").insert({ id, nickname });
  // 두 번 눌러 이미 저장된 경우는 그대로 다음 단계로 간다
  if (error && error.code !== UNIQUE_VIOLATION) return { error: RETRY, value: nickname };
  redirect("/onboarding");
}

export async function joinGroup(_: FormState, form: FormData): Promise<FormState> {
  const code = read(form, "code");
  if (!code) return { error: "초대 코드를 적어 주세요." };
  const supabase = await createClient();
  const { error } = await supabase.rpc("join_group", { p_code: code });
  if (error) {
    const messages: Record<string, string> = {
      invalid_code: "없는 초대 코드예요. 다시 확인해 주세요.",
      group_full: "이미 정원이 찬 그룹이에요.",
    };
    return { error: messages[error.message] ?? RETRY, value: code };
  }
  redirect("/");
}

export async function createGroup(_: FormState, form: FormData): Promise<FormState> {
  const name = read(form, "name");
  if (name.length < 1 || name.length > 20) {
    return { error: "그룹 이름은 1~20자로 적어 주세요.", value: name };
  }
  const supabase = await createClient();
  const { error } = await supabase.rpc("create_group", {
    p_name: name,
    p_season: defaultSeason(),
  });
  if (error) return { error: RETRY, value: name };
  redirect("/");
}
