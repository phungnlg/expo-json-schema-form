import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import type { FieldSpec, DocumentRef } from '@/src/schema/types';

interface Props {
  field: FieldSpec;
  value: unknown;
  onChange: (v: unknown) => void;
}

export function FieldRenderer({ field, value, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>
        {field.label}
        {field.required ? <Text style={styles.req}> *</Text> : null}
      </Text>
      {(() => {
        switch (field.type) {
          case 'text':
          case 'number':
            return (
              <TextInput
                style={styles.input}
                value={value === undefined ? '' : String(value)}
                onChangeText={(t) => onChange(field.type === 'number' ? t.replace(/[^0-9.]/g, '') : t)}
                placeholder={field.placeholder}
                keyboardType={field.type === 'number' ? 'decimal-pad' : 'default'}
              />
            );
          case 'textarea':
            return (
              <TextInput
                style={[styles.input, styles.area]}
                value={value === undefined ? '' : String(value)}
                onChangeText={(t) => onChange(t)}
                multiline
                placeholder={field.placeholder}
              />
            );
          case 'radio':
            return (
              <View>
                {field.options?.map((opt) => {
                  const selected = value === opt.value;
                  return (
                    <Pressable key={opt.value} style={styles.radioRow} onPress={() => onChange(opt.value)}>
                      <View style={[styles.radio, selected && styles.radioOn]} />
                      <Text style={styles.radioLabel}>{opt.label}</Text>
                    </Pressable>
                  );
                })}
              </View>
            );
          case 'date':
            return <DateField value={value as string | undefined} onChange={onChange} />;
          case 'file':
            return <FilePicker value={value as DocumentRef[] | undefined} onChange={onChange} accept={field.accept} />;
          case 'image':
            return <ImagePickerField value={value as DocumentRef[] | undefined} onChange={onChange} />;
          default:
            return null;
        }
      })()}
    </View>
  );
}

function DateField({ value, onChange }: { value?: string; onChange: (v: unknown) => void }) {
  const [show, setShow] = useState(false);
  const date = value ? new Date(value) : new Date();
  return (
    <View>
      <Pressable style={styles.input} onPress={() => setShow(true)}>
        <Text>{value ? new Date(value).toLocaleDateString() : 'Pick date'}</Text>
      </Pressable>
      {show && (
        <DateTimePicker
          mode="date"
          value={date}
          onChange={(_, d) => {
            setShow(Platform.OS === 'ios');
            if (d) onChange(d.toISOString());
          }}
        />
      )}
    </View>
  );
}

function FilePicker({
  value,
  onChange,
  accept,
}: {
  value?: DocumentRef[];
  onChange: (v: unknown) => void;
  accept?: string[];
}) {
  const pick = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: accept ?? '*/*',
      multiple: true,
      copyToCacheDirectory: true,
    });
    if (res.canceled) return;
    const next: DocumentRef[] = res.assets.map((a) => ({
      uri: a.uri,
      name: a.name,
      mime: a.mimeType ?? 'application/octet-stream',
    }));
    onChange([...(value ?? []), ...next]);
  };
  return (
    <View>
      <Pressable style={styles.upload} onPress={pick}>
        <Text style={styles.uploadText}>Upload file</Text>
      </Pressable>
      {(value ?? []).map((d) => (
        <Text key={d.uri} style={styles.fileChip}>📄 {d.name}</Text>
      ))}
    </View>
  );
}

function ImagePickerField({ value, onChange }: { value?: DocumentRef[]; onChange: (v: unknown) => void }) {
  const pick = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images });
    if (res.canceled) return;
    const a = res.assets[0];
    onChange([...(value ?? []), { uri: a.uri, name: a.fileName ?? `image-${Date.now()}.jpg`, mime: 'image/jpeg' }]);
  };
  return (
    <View>
      <Pressable style={styles.upload} onPress={pick}>
        <Text style={styles.uploadText}>Pick image</Text>
      </Pressable>
      {(value ?? []).map((d) => (
        <Text key={d.uri} style={styles.fileChip}>🖼 {d.name}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 16 },
  label: { fontSize: 13, color: '#444', marginBottom: 6 },
  req: { color: '#d63b3b' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 15 },
  area: { minHeight: 100, textAlignVertical: 'top' },
  radioRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  radio: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: '#999', marginRight: 10 },
  radioOn: { borderColor: '#1f6feb', backgroundColor: '#1f6feb' },
  radioLabel: { fontSize: 15 },
  upload: { padding: 12, borderRadius: 8, backgroundColor: '#eef2ff', alignItems: 'center' },
  uploadText: { color: '#1f6feb', fontWeight: '600' },
  fileChip: { marginTop: 8, padding: 8, backgroundColor: '#f6f8fa', borderRadius: 6, fontSize: 13 },
});
