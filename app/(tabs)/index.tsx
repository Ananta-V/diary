import { useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { runQuery } from "../../lib/database";

type Entry = {
  id: number;
  title: string;
  content: string;
  created_at: string;
};

export default function DiaryHome() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");

  async function loadEntries() {
    try {
      const result = await runQuery(
        "SELECT * FROM entries ORDER BY created_at DESC"
      );

      setEntries(result.rows as Entry[]);
    } catch (error) {
      console.error(error);
    }
  }

  async function addEntry() {
    if (!title || !content) return;

    try {
      await runQuery(
        "INSERT INTO entries (title, content) VALUES (?, ?)",
        [title, content]
      );
      setTitle("");
      setContent("");
      loadEntries();
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteEntry(id: number) {
    try {
      await runQuery("DELETE FROM entries WHERE id = ?", [id]);
      loadEntries();
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadEntries();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📔 My Diary</Text>

      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Write something..."
        value={content}
        onChangeText={setContent}
        style={[styles.input, { height: 80 }]}
        multiline
      />

      <Button title="Add Entry" onPress={addEntry} />

      <FlatList
        data={entries}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.entry}>
            <Text style={styles.entryTitle}>{item.title}</Text>
            <Text>{item.content}</Text>
            <Button title="Delete" onPress={() => deleteEntry(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 60 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", marginBottom: 10, padding: 8, borderRadius: 6 },
  entry: { padding: 10, borderWidth: 1, borderColor: "#eee", marginTop: 10, borderRadius: 6 },
  entryTitle: { fontWeight: "bold" },
});