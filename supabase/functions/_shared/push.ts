// @ts-nocheck -- Supabase Edge Function executada pelo Deno, fora do compilador Next.js.
// Notificacao no navegador (Web Push). O par de chaves e gerado aqui no primeiro uso e fica em app_settings,
// tabela que so as funcoes do servidor leem. A chave privada nunca sai do servidor.
import webpush from "npm:web-push@3.6.7";

const SUBJECT = "https://maocommao-org-com.vercel.app/";

// So os servicos de notificacao dos navegadores: o servidor nunca chama um endereco qualquer.
export const isPushEndpoint = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && /(^|\.)(fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com|push\.apple\.com)$/.test(url.hostname);
  } catch { return false; }
};

export async function vapidKeys(supabase) {
  const read = async () => (await supabase.from("app_settings").select("value").eq("key", "vapid_keys").maybeSingle()).data?.value;
  let value = await read();
  if (!value) {
    await supabase.from("app_settings").upsert({ key: "vapid_keys", value: JSON.stringify(webpush.generateVAPIDKeys()) }, { onConflict: "key", ignoreDuplicates: true });
    value = await read();
  }
  return JSON.parse(value);
}

// enrollmentId vazio = todas as familias; senao, so as contas vinculadas aquele aluno.
// A mensagem e sempre generica: nenhum dado do aluno aparece na tela bloqueada.
export async function notifyFamilies(supabase, body: string, enrollmentId: string | null = null) {
  try {
    let query = supabase.from("push_subscriptions").select("id, endpoint, p256dh, auth").limit(1000);
    if (enrollmentId) {
      const { data: links } = await supabase.from("family_links").select("user_id").eq("enrollment_id", enrollmentId);
      if (!links?.length) return 0;
      query = query.in("user_id", links.map((l) => l.user_id));
    }
    const { data: subs } = await query;
    if (!subs?.length) return 0;
    const keys = await vapidKeys(supabase);
    const payload = JSON.stringify({ title: "Mão Com Mão", body });
    const gone: string[] = [];
    let sent = 0;
    for (let i = 0; i < subs.length; i += 25) {
      await Promise.all(subs.slice(i, i + 25).map(async (s) => {
        try {
          await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload,
            { vapidDetails: { subject: SUBJECT, publicKey: keys.publicKey, privateKey: keys.privateKey }, TTL: 86400, timeout: 8000 });
          sent++;
        } catch (error) {
          if (error?.statusCode === 404 || error?.statusCode === 410) gone.push(s.id);
          else console.error(`[push] stage=send status=${error?.statusCode ?? "?"}`);
        }
      }));
    }
    if (gone.length) await supabase.from("push_subscriptions").delete().in("id", gone);
    return sent;
  } catch (error) {
    // Falha na notificacao nao desfaz a publicacao.
    console.error(`[push] stage=unexpected message=${error instanceof Error ? error.message : "unknown"}`);
    return 0;
  }
}
