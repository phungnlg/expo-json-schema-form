import { Pressable, ScrollView, StyleSheet, Text, View, Alert } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import * as FileSystem from 'expo-file-system';
import { useRequestStore } from '@/src/store/requestStore';

export default function RequestDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const req = useRequestStore((s) => s.requests.find((r) => r.id === id));

  if (!req) return <Text style={styles.empty}>Not found</Text>;

  const download = async (uri: string, name: string) => {
    const target = `${FileSystem.documentDirectory}${name}`;
    await FileSystem.copyAsync({ from: uri, to: target });
    Alert.alert('Saved', `Document saved to ${target}`);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{req.title}</Text>
      <Text style={styles.sub}>Submitted {new Date(req.createdAt).toLocaleString()}</Text>
      <Text style={styles.status}>{req.status}</Text>

      <Text style={styles.heading}>Fields</Text>
      {Object.entries(req.fields).map(([k, v]) => (
        <View key={k} style={styles.row}>
          <Text style={styles.k}>{k}</Text>
          <Text style={styles.v}>{typeof v === 'object' ? JSON.stringify(v) : String(v)}</Text>
        </View>
      ))}

      <Text style={styles.heading}>Documents ({req.documents.length})</Text>
      {req.documents.map((d) => (
        <Pressable key={d.uri} style={styles.doc} onPress={() => download(d.uri, d.name)}>
          <Text style={styles.docName}>{d.name}</Text>
          <Text style={styles.docMeta}>{d.mime} · download</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 22, fontWeight: '700' },
  sub: { color: '#666', fontSize: 12, marginTop: 4 },
  status: { color: '#1f6feb', marginTop: 4, fontWeight: '500' },
  heading: { fontSize: 14, fontWeight: '600', color: '#444', marginTop: 20, marginBottom: 8 },
  row: { paddingVertical: 8, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  k: { color: '#888', fontSize: 12 },
  v: { fontSize: 14 },
  doc: { padding: 12, borderRadius: 8, backgroundColor: '#f6f8fa', marginBottom: 8 },
  docName: { fontWeight: '600' },
  docMeta: { color: '#666', fontSize: 12, marginTop: 2 },
  empty: { padding: 24, color: '#888' },
});
