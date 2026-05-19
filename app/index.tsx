import { useEffect } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useRequestStore } from '@/src/store/requestStore';

export default function Home() {
  const router = useRouter();
  const requests = useRequestStore((s) => s.requests);
  const load = useRequestStore((s) => s.load);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <View style={styles.container}>
      <Pressable style={styles.cta} onPress={() => router.push('/wizard/0')}>
        <Text style={styles.ctaText}>Start new request</Text>
      </Pressable>
      <Text style={styles.heading}>History ({requests.length})</Text>
      <FlatList
        data={requests}
        keyExtractor={(r) => r.id}
        renderItem={({ item }) => (
          <Link href={`/request/${item.id}`} asChild>
            <Pressable style={styles.row}>
              <Text style={styles.rowTitle}>{item.title}</Text>
              <Text style={styles.rowSub}>{new Date(item.createdAt).toLocaleString()}</Text>
              <Text style={styles.rowStatus}>{item.status}</Text>
            </Pressable>
          </Link>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No submissions yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  cta: { backgroundColor: '#1f6feb', padding: 16, borderRadius: 12, marginBottom: 16 },
  ctaText: { color: '#fff', textAlign: 'center', fontWeight: '600', fontSize: 16 },
  heading: { fontSize: 14, fontWeight: '600', color: '#444', marginBottom: 8 },
  row: { paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee' },
  rowTitle: { fontSize: 15, fontWeight: '500' },
  rowSub: { fontSize: 12, color: '#666' },
  rowStatus: { fontSize: 12, color: '#1f6feb', marginTop: 2 },
  empty: { color: '#888', textAlign: 'center', marginTop: 24 },
});
