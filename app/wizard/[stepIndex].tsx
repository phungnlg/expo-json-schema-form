import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRequestStore } from '@/src/store/requestStore';
import { FieldRenderer } from '@/src/renderer/FieldRenderer';
import { validateStep } from '@/src/schema/validator';
import schema from '@/schemas/insurance-claim.json';

export default function WizardStep() {
  const router = useRouter();
  const { stepIndex } = useLocalSearchParams<{ stepIndex: string }>();
  const idx = parseInt(stepIndex ?? '0', 10);
  const draft = useRequestStore((s) => s.draft);
  const setDraft = useRequestStore((s) => s.setDraft);
  const submit = useRequestStore((s) => s.submit);

  const step = useMemo(() => schema.steps[idx], [idx]);
  const isLast = idx === schema.steps.length - 1;

  if (!step) return null;

  const onNext = async () => {
    const errors = validateStep(step, draft);
    if (errors.length) {
      Alert.alert('Required', errors.join('\n'));
      return;
    }
    if (isLast) {
      const req = await submit(schema.title);
      router.replace(`/request/${req.id}`);
    } else {
      router.push(`/wizard/${idx + 1}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.progress}>Step {idx + 1} / {schema.steps.length}</Text>
      <Text style={styles.title}>{step.title}</Text>
      <ScrollView contentContainerStyle={styles.scroll}>
        {step.fields.map((field) => (
          <FieldRenderer
            key={field.key}
            field={field}
            value={draft[field.key]}
            onChange={(v) => setDraft({ [field.key]: v })}
          />
        ))}
      </ScrollView>
      <Pressable style={styles.cta} onPress={onNext}>
        <Text style={styles.ctaText}>{isLast ? 'Submit' : 'Next'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  progress: { color: '#666', fontSize: 12, marginBottom: 4 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 16 },
  scroll: { paddingBottom: 24 },
  cta: { backgroundColor: '#1f6feb', padding: 14, borderRadius: 12 },
  ctaText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
});
