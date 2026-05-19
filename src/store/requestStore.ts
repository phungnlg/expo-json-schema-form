import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { RequestRecord, DocumentRef } from '@/src/schema/types';

const KEY = 'requests/v1';

interface State {
  draft: Record<string, unknown>;
  requests: RequestRecord[];
  load: () => Promise<void>;
  setDraft: (patch: Record<string, unknown>) => void;
  resetDraft: () => void;
  submit: (title: string) => Promise<RequestRecord>;
}

export const useRequestStore = create<State>((set, get) => ({
  draft: {},
  requests: [],
  load: async () => {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) set({ requests: JSON.parse(raw) });
  },
  setDraft: (patch) => set({ draft: { ...get().draft, ...patch } }),
  resetDraft: () => set({ draft: {} }),
  submit: async (title) => {
    const draft = get().draft;
    const documents: DocumentRef[] = [];
    const fields: Record<string, unknown> = {};
    Object.entries(draft).forEach(([k, v]) => {
      if (Array.isArray(v) && v.length && typeof v[0] === 'object' && 'uri' in (v[0] as object)) {
        documents.push(...(v as DocumentRef[]));
      } else {
        fields[k] = v;
      }
    });
    const req: RequestRecord = {
      id: `req_${Date.now()}`,
      title,
      createdAt: Date.now(),
      status: 'submitted',
      fields,
      documents,
    };
    const next = [req, ...get().requests];
    set({ requests: next, draft: {} });
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
    return req;
  },
}));
