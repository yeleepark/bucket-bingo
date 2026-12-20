import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createClient } from "./supabase/server";

export type Group = { id: string; name: string; season: number; inviteCode: string };
export type Viewer = { id: string; nickname: string | null; group: Group | null };

/** 현재 사용자와 최근 가입한 그룹. 비로그인이면 /login으로 보낸다. 요청당 한 번만 조회한다. */
export const getViewer = cache(async (): Promise<Viewer> => {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  const id = auth?.claims.sub;
  if (!id) redirect("/login");

  const [profile, membership] = await Promise.all([
    supabase.from("profiles").select("nickname").eq("id", id).maybeSingle<{ nickname: string }>(),
    supabase
      .from("members")
      .select("groups(id, name, season, invite_code)")
      .eq("user_id", id)
      .order("joined_at", { ascending: false })
      .limit(1)
      .maybeSingle<{
        groups: { id: string; name: string; season: number; invite_code: string };
      }>(),
  ]);
  if (profile.error) throw profile.error;
  if (membership.error) throw membership.error;

  const group = membership.data?.groups;
  return {
    id,
    nickname: profile.data?.nickname ?? null,
    group: group
      ? { id: group.id, name: group.name, season: group.season, inviteCode: group.invite_code }
      : null,
  };
});

/** 닉네임과 그룹까지 갖춘 사용자만 통과. 아니면 /onboarding으로 보낸다. */
export async function requireMember() {
  const { id, nickname, group } = await getViewer();
  if (!nickname || !group) redirect("/onboarding");
  return { id, nickname, group };
}

export async function getMembers(groupId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("members")
    .select("user_id, profiles(nickname)")
    .eq("group_id", groupId)
    .order("joined_at")
    .overrideTypes<{ user_id: string; profiles: { nickname: string } }[], { merge: false }>();
  if (error) throw error;
  return data.map((m) => ({ id: m.user_id, nickname: m.profiles.nickname }));
}
