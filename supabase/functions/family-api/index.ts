// @ts-nocheck -- Supabase Edge Function executada pelo Deno, fora do compilador Next.js.
// API da familia (pais/responsaveis e alunos adultos): cadastro com codigo do grupo, vinculo ao aluno por
// matricula + data de nascimento, acompanhamento (presencas, faixa) e mensagens para os mestres.
// Cada conta so enxerga os alunos que ela mesma vinculou.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { isPushEndpoint, vapidKeys } from "../_shared/push.ts";

const cors = {
  "Access-Control-Allow-Origin": "*", // o app Android nao tem origem web; toda acao exige token
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" },
});

const pickKey = (list: string | undefined, fallback: string | undefined) => {
  try { const parsed = JSON.parse(list || "{}"); if (parsed.default) return parsed.default; } catch { /* formato inesperado */ }
  return fallback;
};

const today = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" }).format(new Date());
const norm = (value: unknown) => String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const adminKey = pickKey(Deno.env.get("SUPABASE_SECRET_KEYS"), Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"));
    const publicKey = pickKey(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS"), Deno.env.get("SUPABASE_ANON_KEY"));
    if (!adminKey || !publicKey) { console.error("[family] stage=config error=missing_keys"); return json({ error: "server_misconfigured" }, 500); }

    const body = await request.json().catch(() => ({}));
    const supabase = createClient(url, adminKey, { auth: { persistSession: false } });

    const passwordLogin = async (email: string, password: string) => {
      const response = await fetch(`${url}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: { apikey: publicKey, "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) return null;
      const session = await response.json();
      return { access_token: session.access_token, refresh_token: session.refresh_token, expires_in: session.expires_in };
    };

    // Limite de tentativas erradas por hora.
    const failures = async (bucket: string) => {
      const since = new Date(Date.now() - 3600_000).toISOString();
      const { count } = await supabase.from("rate_limits").select("id", { count: "exact", head: true }).eq("bucket", bucket).gte("created_at", since);
      return count || 0;
    };
    const fail = (bucket: string) => supabase.from("rate_limits").insert({ bucket });

    if (body.action === "login") {
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      if (!email || !password) return json({ error: "invalid_credentials" }, 401);
      const session = await passwordLogin(email, password);
      if (!session) return json({ error: "invalid_credentials" }, 401);
      return json(session);
    }

    if (body.action === "refresh") {
      const response = await fetch(`${url}/auth/v1/token?grant_type=refresh_token`, {
        method: "POST",
        headers: { apikey: publicKey, "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: String(body.refresh_token || "") }),
      });
      if (!response.ok) return json({ error: "unauthorized" }, 401);
      const session = await response.json();
      return json({ access_token: session.access_token, refresh_token: session.refresh_token, expires_in: session.expires_in });
    }

    // Cadastro da familia: exige o codigo que so os mestres divulgam no grupo.
    if (body.action === "register") {
      const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
      const bucket = `reg:${ip}`;
      if ((await failures(bucket)) >= 8) return json({ error: "too_many_attempts" }, 429);
      const { data: setting } = await supabase.from("app_settings").select("value").eq("key", "family_signup_code").maybeSingle();
      if (!setting || (norm(body.code) !== norm(setting.value) && `MCM${norm(body.code)}` !== norm(setting.value))) { // aceita o codigo com ou sem o prefixo "MCM" (as familias digitam so a parte final)
         await fail(bucket); return json({ error: "invalid_code" }, 403); }
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      const name = String(body.name || "").trim().slice(0, 120);
      if (!EMAIL.test(email) || name.length < 3) return json({ error: "missing_field" }, 400);
      if (password.length < 8) return json({ error: "weak_password" }, 400);
      const created = await supabase.auth.admin.createUser({ email, password, email_confirm: true });
      if (created.error || !created.data?.user) {
        const text = String(created.error?.message || "").toLowerCase();
        if (text.includes("already") || text.includes("registered") || text.includes("exists")) return json({ error: "email_in_use" }, 409);
        console.error(`[family] stage=create_user message=${created.error?.message ?? "unknown"}`);
        return json({ error: "server_error" }, 500);
      }
      const { error } = await supabase.from("family_accounts").insert({ user_id: created.data.user.id, full_name: name });
      if (error) { console.error(`[family] stage=register db_code=${error.code ?? "?"}`); return json({ error: "server_error" }, 500); }
      const session = await passwordLogin(email, password);
      return session ? json(session) : json({ error: "server_error" }, 500);
    }

    // ---- Acoes autenticadas ----
    const token = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData?.user) return json({ error: "unauthorized" }, 401);
    const userId = userData.user.id;
    const { data: account } = await supabase.from("family_accounts").select("full_name").eq("user_id", userId).maybeSingle();
    if (!account) return json({ error: "forbidden" }, 403);

    if (body.action === "me") return json({ name: account.full_name });

    const linkedIds = async () => {
      const { data } = await supabase.from("family_links").select("enrollment_id").eq("user_id", userId);
      return (data || []).map((l) => l.enrollment_id);
    };

    // Alunos vinculados a esta conta (so aprovados).
    if (body.action === "students") {
      const ids = await linkedIds();
      if (!ids.length) return json({ students: [] });
      const { data: rows } = await supabase.from("student_enrollments")
        .select("id, student_full_name, training_time, photo_path, belt, belt_stripes, membership_number, card_valid_until, birth_date, height_cm, weight_kg, body_updated_at")
        .in("id", ids).eq("status", "approved").order("student_full_name");
      const since = `${today().slice(0, 8)}01`;
      const { data: att } = await supabase.from("attendance").select("enrollment_id, session_date").in("enrollment_id", ids);
      const total = new Map<string, number>();
      const month = new Map<string, number>();
      const last = new Map<string, string>();
      for (const a of att || []) {
        total.set(a.enrollment_id, (total.get(a.enrollment_id) || 0) + 1);
        if (a.session_date >= since) month.set(a.enrollment_id, (month.get(a.enrollment_id) || 0) + 1);
        if (!last.get(a.enrollment_id) || a.session_date > last.get(a.enrollment_id)!) last.set(a.enrollment_id, a.session_date);
      }
      const paths = (rows || []).map((r) => r.photo_path).filter(Boolean);
      const photos: Record<string, string> = {};
      if (paths.length) {
        const { data: signed } = await supabase.storage.from("student-photos").createSignedUrls(paths, 3600);
        for (const item of signed || []) if (item.path && item.signedUrl) photos[item.path] = item.signedUrl;
      }
      return json({
        students: (rows || []).map((r) => ({
          id: r.id, name: r.student_full_name, training_time: r.training_time, belt: r.belt, belt_stripes: r.belt_stripes,
          membership_number: r.membership_number, card_valid_until: r.card_valid_until, photo_url: photos[r.photo_path] || null,
          birth_date: r.birth_date, height_cm: r.height_cm, weight_kg: r.weight_kg, body_updated_at: r.body_updated_at,
          attendance_total: total.get(r.id) || 0, attendance_month: month.get(r.id) || 0, last_attendance: last.get(r.id) || null,
        })),
      });
    }

    // Vincular um aluno: matricula + data de nascimento precisam bater com um cadastro APROVADO.
    if (body.action === "link_student") {
      const bucket = `link:${userId}`;
      if ((await failures(bucket)) >= 6) return json({ error: "too_many_attempts" }, 429);
      const membership = norm(body.membership_number);
      const birth = String(body.birth_date || "");
      if (!membership || !/^\d{4}-\d{2}-\d{2}$/.test(birth)) return json({ error: "missing_field" }, 400);
      const { data: candidates } = await supabase.from("student_enrollments").select("id, membership_number, birth_date")
        .eq("status", "approved").eq("birth_date", birth).not("membership_number", "is", null);
      const match = (candidates || []).find((c) => norm(c.membership_number) === membership);
      if (!match) { await fail(bucket); return json({ error: "no_match" }, 404); }
      const relationship = body.relationship === "proprio" ? "proprio" : "responsavel";
      const { error } = await supabase.from("family_links").upsert({ user_id: userId, enrollment_id: match.id, relationship }, { onConflict: "user_id,enrollment_id", ignoreDuplicates: true });
      if (error) { console.error(`[family] stage=link db_code=${error.code ?? "?"}`); return json({ error: "server_error" }, 500); }
      await supabase.from("enrollment_events").insert({ enrollment_id: match.id, actor_id: userId, event_type: "family_linked", metadata: { relationship } });
      return json({ ok: true });
    }

    if (body.action === "unlink_student") {
      const { error } = await supabase.from("family_links").delete().eq("user_id", userId).eq("enrollment_id", String(body.enrollment_id || ""));
      if (error) return json({ error: "server_error" }, 500);
      return json({ ok: true });
    }

    // Detalhe de um aluno vinculado: presencas dos ultimos 180 dias e historico de faixa.
    if (body.action === "student_detail") {
      const id = String(body.enrollment_id || "");
      if (!(await linkedIds()).includes(id)) return json({ error: "not_found" }, 404);
      const sinceDate = new Date(Date.now() - 180 * 86400_000).toISOString().slice(0, 10);
      const [{ data: att }, { data: events }, { data: reports }] = await Promise.all([
        supabase.from("attendance").select("session_date").eq("enrollment_id", id).gte("session_date", sinceDate).order("session_date", { ascending: false }),
        supabase.from("enrollment_events").select("created_at, metadata").eq("enrollment_id", id).eq("event_type", "belt_changed").order("created_at", { ascending: false }).limit(30),
        // Relatorios para todos + os deste aluno (o vinculo ja foi conferido acima).
        supabase.from("student_reports").select("id, enrollment_id, title, body, created_at").eq("active", true).or(`enrollment_id.is.null,enrollment_id.eq.${id}`).order("created_at", { ascending: false }).limit(12),
      ]);
      return json({
        attendance: (att || []).map((a) => a.session_date),
        reports: (reports || []).map((r) => ({ id: r.id, individual: Boolean(r.enrollment_id), title: r.title, body: r.body, created_at: r.created_at })),
        belt_history: (events || []).map((e) => ({ at: e.created_at, belt: e.metadata?.belt ?? null, stripes: e.metadata?.stripes ?? 0 })),
      });
    }

    // Leitura da faixa/carteirinha no app: devolve o aluno SO se o chip for de um aluno vinculado a esta conta.
    // A resposta nao diz de quem e o chip quando nao e da familia (evita descobrir alunos).
    if (body.action === "tag_scan") {
      const bucket = `tag:${userId}`;
      if ((await failures(bucket)) >= 12) return json({ error: "too_many_attempts" }, 429);
      const uid = String(body.tag_uid || "").replace(/[^0-9a-fA-F]/g, "").toUpperCase();
      if (uid.length < 8 || uid.length > 20) return json({ error: "invalid_tag" }, 400);
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(uid));
      const hash = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
      const { data: card } = await supabase.from("nfc_cards").select("enrollment_id").eq("tag_hash", hash).eq("status", "active").maybeSingle();
      if (!card || !(await linkedIds()).includes(card.enrollment_id)) { await fail(bucket); return json({ error: "not_your_tag" }, 404); }
      return json({ enrollment_id: card.enrollment_id });
    }

    // A familia atualiza altura e peso do aluno vinculado (a idade e calculada pela data de nascimento).
    if (body.action === "update_body") {
      const id = String(body.enrollment_id || "");
      if (!(await linkedIds()).includes(id)) return json({ error: "not_found" }, 404);
      const height = Math.round(Number(String(body.height_cm ?? "").replace(",", ".")));
      const weight = Math.round(Number(String(body.weight_kg ?? "").replace(",", ".")) * 10) / 10;
      if (!(height >= 50 && height <= 230)) return json({ error: "invalid_height" }, 400);
      if (!(weight >= 10 && weight <= 250)) return json({ error: "invalid_weight" }, 400);
      const now = new Date().toISOString();
      const { error } = await supabase.from("student_enrollments").update({ height_cm: height, weight_kg: weight, body_updated_at: now, updated_at: now }).eq("id", id);
      if (error) { console.error(`[family] stage=update_body db_code=${error.code ?? "?"}`); return json({ error: "server_error" }, 500); }
      await supabase.from("enrollment_events").insert({ enrollment_id: id, actor_id: userId, event_type: "body_updated", metadata: { height_cm: height, weight_kg: weight } });
      return json({ ok: true });
    }

    // Mensagem/sugestao da familia para os mestres.
    if (body.action === "send_message") {
      const id = String(body.enrollment_id || "");
      const text = String(body.body || "").trim().slice(0, 1000);
      if (!text) return json({ error: "missing_field" }, 400);
      if (!(await linkedIds()).includes(id)) return json({ error: "not_found" }, 404);
      const since = new Date(Date.now() - 3600_000).toISOString();
      const { count } = await supabase.from("family_messages").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", since);
      if ((count || 0) >= 10) return json({ error: "too_many_attempts" }, 429);
      const { error } = await supabase.from("family_messages").insert({ user_id: userId, enrollment_id: id, body: text });
      if (error) { console.error(`[family] stage=message db_code=${error.code ?? "?"}`); return json({ error: "server_error" }, 500); }
      return json({ ok: true });
    }

    // Biblioteca: a familia (pais e alunos) so ve itens para "todos".
    if (body.action === "library") {
      const { data } = await supabase.from("library_items").select("id, category, title, description, url, audience").eq("active", true).eq("audience", "todos").order("category").order("sort_order").order("created_at");
      return json({ items: data || [] });
    }

    // Jornal do Jiu-Jitsu (leitura).
    if (body.action === "news") {
      const { data } = await supabase.from("news_posts").select("id, category, title, summary, source_name, source_url, event_date, pinned, created_at").eq("active", true).order("pinned", { ascending: false }).order("created_at", { ascending: false }).limit(100);
      return json({ posts: data || [] });
    }

    if (body.action === "content") {
      const { data } = await supabase.from("app_content").select("slug, title, body").order("sort_order").order("slug");
      return json({ sections: data || [] });
    }

    if (body.action === "announcements") {
      const { data } = await supabase.from("announcements").select("id, title, body, created_at").eq("active", true).order("created_at", { ascending: false }).limit(30);
      return json({ announcements: data || [] });
    }

    // Notificacoes no navegador.
    if (body.action === "push_key") return json({ key: (await vapidKeys(supabase)).publicKey });
    if (body.action === "push_subscribe") {
      const endpoint = String(body.endpoint || "");
      const p256dh = String(body.p256dh || "");
      const auth = String(body.auth || "");
      if (endpoint.length > 1000 || !isPushEndpoint(endpoint) || !/^[A-Za-z0-9_=-]{60,120}$/.test(p256dh) || !/^[A-Za-z0-9_=-]{16,40}$/.test(auth)) return json({ error: "invalid_request" }, 400);
      const { count } = await supabase.from("push_subscriptions").select("id", { count: "exact", head: true }).eq("user_id", userId);
      if ((count || 0) >= 10) await supabase.from("push_subscriptions").delete().eq("user_id", userId);
      const { error } = await supabase.from("push_subscriptions").upsert({ user_id: userId, endpoint, p256dh, auth }, { onConflict: "endpoint" });
      if (error) { console.error(`[family] stage=push_subscribe db_code=${error.code ?? "?"}`); return json({ error: "server_error" }, 500); }
      return json({ ok: true });
    }
    if (body.action === "push_unsubscribe") {
      await supabase.from("push_subscriptions").delete().eq("user_id", userId).eq("endpoint", String(body.endpoint || ""));
      return json({ ok: true });
    }

    return json({ error: "invalid_request" }, 400);
  } catch (error) {
    console.error(`[family] stage=unexpected message=${error instanceof Error ? error.message : "unknown"}`);
    return json({ error: "server_error" }, 500);
  }
});
