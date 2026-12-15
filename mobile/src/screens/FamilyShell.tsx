import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Alert, Image, Pressable, RefreshControl, ScrollView, Text, TextInput, View } from "react-native";
import { api, ApiError, errorText, FamilyDetail, FamilyStudent } from "../api";
import { BELT_COLORS } from "../belts";
import { cancelRead, nfcStatus, openNfcSettings, readUid } from "../nfc";
import { colors } from "../theme";
import { BeltBar, Button, fmtDate, Header, styles } from "../ui";

type View_ = { name: "home" } | { name: "link" } | { name: "student"; student: FamilyStudent; fromBelt?: boolean };

// Area da familia: pais/responsaveis e alunos adultos veem so os alunos que vincularam.
export default function FamilyShell({ onLogout }: { onLogout: () => void }) {
  const [view, setView] = useState<View_>({ name: "home" });
  const [students, setStudents] = useState<FamilyStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [scanning, setScanning] = useState(false);

  // Encosta o celular na faixa (ou carteirinha): abre a area do aluno, se ele estiver vinculado a esta conta.
  async function scanBelt() {
    setError("");
    let nfc: Awaited<ReturnType<typeof nfcStatus>>;
    try { nfc = await nfcStatus(); } catch { nfc = "unsupported"; }
    if (nfc === "unsupported") return setError("Este celular não tem NFC.");
    if (nfc === "disabled") {
      Alert.alert("NFC desligado", "Ligue o NFC para ler a faixa.", [{ text: "Abrir configurações", onPress: openNfcSettings }, { text: "Cancelar", style: "cancel" }]);
      return;
    }
    if (!students.length) return setError("Vincule o aluno primeiro (botão \"Vincular aluno\").");
    setScanning(true);
    try {
      const uid = await readUid();
      const res = await api<{ enrollment_id: string }>({ action: "tag_scan", tag_uid: uid }, "family");
      const found = students.find((s) => s.id === res.enrollment_id);
      if (found) setView({ name: "student", student: found, fromBelt: true });
      else setError("Aluno não encontrado. Puxe a tela para atualizar e tente de novo.");
    } catch (e) {
      // Cancelar a leitura nao e erro.
      if (e instanceof ApiError) setError(errorText(e));
    } finally {
      setScanning(false);
      cancelRead();
    }
  }

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setStudents((await api<{ students: FamilyStudent[] }>({ action: "students" }, "family")).students);
      setError("");
    } catch (e) {
      const text = errorText(e);
      setError(text);
      if (text.startsWith("Sessão expirada")) onLogout();
    } finally {
      setLoading(false);
    }
  }, [onLogout]);

  useEffect(() => { load(); }, [load]);

  if (view.name === "link") return <LinkScreen onBack={(done) => { setView({ name: "home" }); if (done) load(); }} />;
  if (view.name === "student") return <StudentScreen student={view.student} fromBelt={view.fromBelt} onBack={(removed) => { setView({ name: "home" }); if (removed) load(); }} />;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingBottom: 60 }} refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.amber} />}>
      <Header title="Meus alunos" sub="Pais, responsáveis e alunos" />
      {!!error && <Text style={styles.error}>{error}</Text>}
      {scanning ? (
        <View style={[styles.card, { borderColor: colors.amber, alignItems: "center", gap: 8 }]}>
          <Text style={[styles.strong, { color: colors.amber, fontSize: 18 }]}>Encoste o celular na faixa</Text>
          <Text style={styles.muted}>Mantenha o celular parado em cima do chip.</Text>
          <ActivityIndicator color={colors.amber} />
          <Button label="Cancelar" kind="secondary" onPress={() => { cancelRead(); setScanning(false); }} />
        </View>
      ) : (
        <Button label="🥋 Ler minha faixa" onPress={scanBelt} />
      )}
      <Button label="Vincular aluno" kind="secondary" onPress={() => setView({ name: "link" })} />
      {loading && !students.length ? <ActivityIndicator color={colors.amber} style={{ marginTop: 30 }} /> : null}
      {!loading && !students.length && !error && (
        <Text style={styles.empty}>Nenhum aluno vinculado ainda.{"\n"}Toque em "Vincular aluno" e informe a matrícula da carteirinha e a data de nascimento.</Text>
      )}
      {students.map((s) => (
        <Pressable key={s.id} style={[styles.card, { flexDirection: "row", gap: 12, alignItems: "center" }]} onPress={() => setView({ name: "student", student: s })}>
          {s.photo_url ? <Image source={{ uri: s.photo_url }} style={styles.photo} /> : <View style={[styles.photo, { backgroundColor: colors.border }]} />}
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.strong} numberOfLines={1}>{s.name}</Text>
            <BeltBar belt={s.belt} stripes={s.belt_stripes} />
            <Text style={styles.muted}>{s.training_time ? `Treino ${s.training_time.slice(0, 2)}h · ` : ""}{s.attendance_month} presença(s) no mês</Text>
          </View>
          <Text style={{ color: colors.muted, fontSize: 22 }}>›</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

function LinkScreen({ onBack }: { onBack: (done: boolean) => void }) {
  const [membership, setMembership] = useState("");
  const [birth, setBirth] = useState("");
  const [self, setSelf] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Aceita DD/MM/AAAA digitado pela pessoa e converte para AAAA-MM-DD.
  const parsed = (() => {
    const m = birth.trim().match(/^(\d{2})\/?(\d{2})\/?(\d{4})$/);
    return m ? `${m[3]}-${m[2]}-${m[1]}` : null;
  })();

  async function submit() {
    if (!membership.trim() || !parsed) return setError("Informe a matrícula e a data de nascimento (DD/MM/AAAA).");
    setBusy(true);
    setError("");
    try {
      await api({ action: "link_student", membership_number: membership, birth_date: parsed, relationship: self ? "proprio" : "responsavel" }, "family");
      Alert.alert("Aluno vinculado!", "Agora você acompanha as presenças e a faixa.");
      onBack(true);
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <ScrollView style={styles.screen} keyboardShouldPersistTaps="handled">
      <Header title="Vincular aluno" sub="Use os dados da carteirinha" right={<Pressable onPress={() => onBack(false)}><Text style={styles.link}>Voltar</Text></Pressable>} />
      <Text style={[styles.muted, { marginBottom: 10 }]}>A matrícula está na carteirinha (exemplo: MCM-2026-0001). A data de nascimento é a do aluno. Os dois precisam bater com o cadastro.</Text>
      <TextInput style={styles.input} placeholder="Matrícula (MCM-2026-0001)" placeholderTextColor={colors.muted} autoCapitalize="characters" value={membership} onChangeText={setMembership} />
      <TextInput style={styles.input} placeholder="Data de nascimento do aluno (DD/MM/AAAA)" placeholderTextColor={colors.muted} keyboardType="numbers-and-punctuation" value={birth} onChangeText={setBirth} maxLength={10} />
      <Pressable onPress={() => setSelf(!self)} style={{ flexDirection: "row", gap: 10, alignItems: "center", marginBottom: 12 }}>
        <Text style={{ color: self ? colors.amber : colors.muted, fontSize: 22 }}>{self ? "☑" : "☐"}</Text>
        <Text style={styles.text}>Eu mesmo(a) sou o aluno(a)</Text>
      </Pressable>
      {!!error && <Text style={styles.error}>{error}</Text>}
      <Button label="Vincular" onPress={submit} busy={busy} />
    </ScrollView>
  );
}

function StudentScreen({ student, fromBelt, onBack }: { student: FamilyStudent; fromBelt?: boolean; onBack: (removed: boolean) => void }) {
  const [detail, setDetail] = useState<FamilyDetail | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [news, setNews] = useState<{ id: string; title: string; category: string }[]>([]);
  const [height, setHeight] = useState(student.height_cm ? String(student.height_cm) : "");
  const [weight, setWeight] = useState(student.weight_kg ? String(student.weight_kg).replace(".", ",") : "");
  const age = student.birth_date ? Math.floor((Date.now() - new Date(`${student.birth_date}T00:00:00`).getTime()) / 31_557_600_000) : null;

  async function saveBody() {
    setBusy(true);
    setError("");
    try {
      await api({ action: "update_body", enrollment_id: student.id, height_cm: height, weight_kg: weight }, "family");
      Alert.alert("Salvo", "Altura e peso atualizados.");
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    api<FamilyDetail>({ action: "student_detail", enrollment_id: student.id }, "family").then(setDetail).catch((e) => setError(errorText(e)));
  }, [student.id]);

  // Ao chegar pela faixa, mostra tambem as ultimas noticias do Jornal.
  useEffect(() => {
    if (!fromBelt) return;
    api<{ posts: { id: string; title: string; category: string }[] }>({ action: "news" }, "family").then((r) => setNews(r.posts.slice(0, 3))).catch(() => undefined);
  }, [fromBelt]);

  async function send() {
    if (!message.trim()) return;
    setBusy(true);
    try {
      await api({ action: "send_message", enrollment_id: student.id, body: message }, "family");
      setMessage("");
      Alert.alert("Enviado", "Sua mensagem chegou aos mestres.");
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  function unlink() {
    Alert.alert("Desvincular aluno?", `${student.name} deixa de aparecer na sua conta. Você pode vincular de novo depois.`, [
      { text: "Não", style: "cancel" },
      { text: "Desvincular", style: "destructive", onPress: async () => { try { await api({ action: "unlink_student", enrollment_id: student.id }, "family"); onBack(true); } catch (e) { setError(errorText(e)); } } },
    ]);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingBottom: 80 }} keyboardShouldPersistTaps="handled">
      <Header title={student.name.split(" ")[0]} sub={student.name} right={<Pressable onPress={() => onBack(false)}><Text style={styles.link}>Voltar</Text></Pressable>} />
      {!!error && <Text style={styles.error}>{error}</Text>}
      <View style={[styles.card, { flexDirection: "row", gap: 12 }]}>
        {student.photo_url ? <Image source={{ uri: student.photo_url }} style={{ width: 96, height: 120, borderRadius: 12 }} /> : null}
        <View style={{ flex: 1, gap: 6 }}>
          <BeltBar belt={student.belt} stripes={student.belt_stripes} width={90} />
          <Text style={styles.text}>{student.belt ? BELT_COLORS[student.belt]?.label : "Faixa não definida"}</Text>
          <Text style={styles.muted}>Matrícula: {student.membership_number || "—"}</Text>
          <Text style={styles.muted}>Carteirinha válida até {fmtDate(student.card_valid_until)}</Text>
          <Text style={styles.muted}>Treino: {student.training_time ? `${student.training_time.slice(0, 2)}h` : "—"}</Text>
        </View>
      </View>

      {fromBelt && (
        <View style={[styles.card, { borderColor: colors.green }]}>
          <Text style={[styles.strong, { color: colors.green, fontSize: 20 }]}>OSS, {student.name.trim().split(" ")[0]}! 🥋</Text>
          <Text style={[styles.text, { marginTop: 6, lineHeight: 22 }]}>Faixa lida. Cada treino é um passo: continue firme, respeite os colegas e se divirta no tatame!</Text>
          {news.length > 0 && <Text style={[styles.strong, { marginTop: 12 }]}>📰 Jornal Mão com Mão</Text>}
          {news.map((n) => <Text key={n.id} style={[styles.muted, { marginTop: 4 }]}>• {n.title}</Text>)}
        </View>
      )}

      {detail?.reports?.map((r) => (
        <View key={r.id} style={[styles.card, { borderColor: colors.amber }]}>
          <Text style={[styles.strong, { color: colors.amber }]}>🏅 {r.title}</Text>
          <Text style={styles.muted}>{fmtDate(r.created_at)}{r.individual ? " · recado só para este aluno" : ""}</Text>
          <Text style={[styles.text, { marginTop: 8, lineHeight: 22 }]}>{r.body.split("{nome}").join(student.name.trim().split(" ")[0])}</Text>
        </View>
      ))}

      <View style={{ flexDirection: "row", gap: 8, marginBottom: 8 }}>
        <View style={[styles.card, { flex: 1, alignItems: "center" }]}><Text style={{ color: colors.green, fontSize: 28, fontWeight: "900" }}>{student.attendance_month}</Text><Text style={styles.muted}>no mês</Text></View>
        <View style={[styles.card, { flex: 1, alignItems: "center" }]}><Text style={{ color: colors.amber, fontSize: 28, fontWeight: "900" }}>{student.attendance_total}</Text><Text style={styles.muted}>no total</Text></View>
        <View style={[styles.card, { flex: 1, alignItems: "center" }]}><Text style={{ color: colors.text, fontSize: 16, fontWeight: "900", marginTop: 8 }}>{fmtDate(student.last_attendance)}</Text><Text style={styles.muted}>última</Text></View>
      </View>

      <Text style={[styles.strong, { marginVertical: 8 }]}>Altura e peso{age !== null ? ` · ${age} anos` : ""}</Text>
      <View style={styles.card}>
        <Text style={styles.muted}>Mantenha atualizado: usamos para escolher a faixa e a categoria na graduação. A idade é calculada pela data de nascimento.</Text>
        <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.muted}>Altura (cm)</Text>
            <TextInput style={styles.input} value={height} onChangeText={setHeight} keyboardType="number-pad" maxLength={3} placeholder="Ex.: 140" placeholderTextColor={colors.muted} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.muted}>Peso (kg)</Text>
            <TextInput style={styles.input} value={weight} onChangeText={setWeight} keyboardType="decimal-pad" maxLength={5} placeholder="Ex.: 38,5" placeholderTextColor={colors.muted} />
          </View>
        </View>
        <Button label="Salvar altura e peso" onPress={saveBody} busy={busy} />
      </View>

      <Text style={[styles.strong, { marginVertical: 8 }]}>Presenças (últimos 6 meses)</Text>
      {!detail && !error && <ActivityIndicator color={colors.amber} />}
      {detail && (
        <View style={styles.card}>
          <Text style={styles.muted}>{detail.attendance.length ? detail.attendance.map(fmtDate).join("  ·  ") : "Nenhuma presença registrada ainda."}</Text>
        </View>
      )}

      <Text style={[styles.strong, { marginVertical: 8 }]}>Histórico de faixa</Text>
      {detail && !detail.belt_history.length && <Text style={styles.muted}>Sem registros.</Text>}
      {detail?.belt_history.map((h, i) => (
        <View key={i} style={[styles.card, { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }]}>
          <BeltBar belt={h.belt} stripes={h.stripes} />
          <Text style={styles.muted}>{fmtDate(h.at)}</Text>
        </View>
      ))}

      <Text style={[styles.strong, { marginVertical: 8 }]}>Mensagem para os mestres</Text>
      <TextInput style={[styles.input, { minHeight: 90, textAlignVertical: "top" }]} placeholder="Sugestão, observação ou recado" placeholderTextColor={colors.muted} value={message} onChangeText={setMessage} multiline maxLength={1000} />
      <Button label="Enviar mensagem" onPress={send} busy={busy} disabled={!message.trim()} />
      <Button label="Desvincular este aluno" kind="secondary" onPress={unlink} />
    </ScrollView>
  );
}
