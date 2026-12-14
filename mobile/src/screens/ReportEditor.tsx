import { useCallback, useEffect, useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { api, errorText } from "../api";
import { colors } from "../theme";
import { Button, fmtDate, styles } from "../ui";

type Student = { id: string; name: string };
type Item = { id: string; student: string | null; title: string; created_at: string };

// Relatorio do aluno (so mestres): para todos ou so para um. A familia recebe notificacao no site.
export default function ReportEditor() {
  const [students, setStudents] = useState<Student[]>([]);
  const [reports, setReports] = useState<Item[]>([]);
  const [who, setWho] = useState<Student | null>(null);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await api<{ students: Student[]; reports: Item[] }>({ action: "reports_list" });
      setStudents(data.students); setReports(data.reports);
    } catch (e) {
      setMessage(errorText(e));
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function publish() {
    setBusy(true);
    try {
      const result = await api<{ notified: number }>({ action: "report_publish", enrollment_id: who?.id ?? "", title, body: text });
      setMessage(`Publicado. Notificações enviadas: ${result.notified}.`);
      setText(""); setWho(null);
      await load();
    } catch (e) {
      setMessage(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  function confirmPublish() {
    if (!title.trim() || !text.trim()) return setMessage("Escreva o título e o texto do relatório.");
    Alert.alert("Publicar relatório?", who ? `Só para ${who.name}.` : "Para TODOS os alunos.", [
      { text: "Não", style: "cancel" },
      { text: "Publicar", onPress: publish },
    ]);
  }

  function remove(item: Item) {
    Alert.alert("Remover relatório?", item.title, [
      { text: "Não", style: "cancel" },
      { text: "Remover", style: "destructive", onPress: async () => { try { await api({ action: "report_remove", id: item.id }); await load(); } catch (e) { setMessage(errorText(e)); } } },
    ]);
  }

  const found = search.trim().length >= 2 ? students.filter((s) => s.name.toLowerCase().includes(search.trim().toLowerCase())).slice(0, 6) : [];

  return (
    <View style={[styles.card, { borderColor: colors.amber }]}>
      <Text style={[styles.strong, { color: colors.amber }]}>Relatório dos alunos</Text>
      <Text style={[styles.text, { marginVertical: 6 }]}>Para: {who ? who.name : "Todos os alunos"}</Text>
      {who ? (
        <Button label="Voltar para todos" kind="secondary" onPress={() => setWho(null)} />
      ) : (
        <TextInput style={styles.input} placeholder="Só para um aluno? Digite o nome" placeholderTextColor={colors.muted} value={search} onChangeText={setSearch} />
      )}
      {!who && found.map((s) => (
        <Pressable key={s.id} onPress={() => { setWho(s); setSearch(""); }} style={{ paddingVertical: 10 }}>
          <Text style={{ color: colors.amber, fontWeight: "800" }}>{s.name}</Text>
        </Pressable>
      ))}
      <TextInput style={styles.input} placeholder="Título (ex.: Relatório da semana)" placeholderTextColor={colors.muted} value={title} onChangeText={setTitle} maxLength={120} />
      <TextInput style={[styles.input, { minHeight: 130, textAlignVertical: "top" }]} placeholder="Texto do relatório. Escreva {nome} onde deve aparecer o nome do aluno." placeholderTextColor={colors.muted} value={text} onChangeText={setText} multiline maxLength={3000} />
      <Button label="Publicar relatório" onPress={confirmPublish} busy={busy} />
      {!!message && <Text style={[styles.muted, { marginTop: 6 }]}>{message}</Text>}
      {reports.map((r) => (
        <View key={r.id} style={{ marginTop: 10 }}>
          <Text style={styles.text}>{r.title}</Text>
          <Text style={styles.muted}>{fmtDate(r.created_at)} · {r.student || "Todos"}</Text>
          <Text onPress={() => remove(r)} style={{ color: colors.red }}>Remover</Text>
        </View>
      ))}
    </View>
  );
}
