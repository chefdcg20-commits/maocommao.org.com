"use client";

import { useEffect, useState } from "react";
import type { Call } from "../_hall/WebHall";

const toBytes = (text: string) => {
  const raw = atob(text.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (text.length % 4)) % 4));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
};
const supported = () => typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

// Desliga a notificacao deste aparelho (usado tambem ao sair da conta).
export async function disableNotifications(call: Call) {
  if (!supported()) return;
  const registration = await navigator.serviceWorker.getRegistration("/familia/");
  const subscription = await registration?.pushManager.getSubscription();
  if (!subscription) return;
  await call({ action: "push_unsubscribe", endpoint: subscription.endpoint });
  await subscription.unsubscribe();
}

export function NotifyButton({ call }: { call: Call }) {
  const [state, setState] = useState<"loading" | "off" | "on" | "unsupported">("loading");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!supported()) return setState("unsupported");
    navigator.serviceWorker.getRegistration("/familia/")
      .then((r) => r?.pushManager.getSubscription())
      .then((s) => setState(s && Notification.permission === "granted" ? "on" : "off"))
      .catch(() => setState("off"));
  }, []);

  async function enable() {
    setBusy(true); setMessage("");
    try {
      if ((await Notification.requestPermission()) !== "granted") return setMessage("As notificações estão bloqueadas neste aparelho. Libere nas configurações do navegador.");
      await navigator.serviceWorker.register("/familia/sw.js", { scope: "/familia/" });
      const registration = await navigator.serviceWorker.ready;
      const key = await call({ action: "push_key" });
      if (!key.ok) throw new Error("key");
      const subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: toBytes(key.data.key) });
      const json = subscription.toJSON();
      const saved = await call({ action: "push_subscribe", endpoint: subscription.endpoint, p256dh: json.keys?.p256dh, auth: json.keys?.auth });
      if (!saved.ok) throw new Error("save");
      setState("on");
    } catch {
      setMessage("Não foi possível ativar agora. Tente de novo.");
    } finally {
      setBusy(false);
    }
  }

  async function disable() {
    setBusy(true);
    try { await disableNotifications(call); setState("off"); } finally { setBusy(false); }
  }

  if (state === "loading") return null;
  if (state === "unsupported") {
    return <p className="rounded-2xl border border-slate-800 bg-slate-900 p-3 text-sm text-slate-400">🔔 Para receber notificações no iPhone: toque em Compartilhar → "Adicionar à Tela de Início" e abra o ícone criado.</p>;
  }
  return (
    <div className="space-y-2">
      {state === "on"
        ? <p className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-700 bg-slate-900 p-3 text-sm">🔔 Notificações ativadas neste aparelho<button disabled={busy} onClick={disable} className="text-slate-400 underline">Desativar</button></p>
        : <button disabled={busy} onClick={enable} className="w-full rounded-xl bg-amber-400 px-5 py-3 font-black text-slate-950 disabled:opacity-60">{busy ? "Aguarde..." : "🔔 Ativar notificações"}</button>}
      {message && <p role="alert" className="rounded-xl bg-red-500/15 p-3 text-sm text-red-300">{message}</p>}
    </div>
  );
}
