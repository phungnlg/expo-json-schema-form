import type { SchemaSpec } from '@/src/schema/types';
import bundled from '@/schemas/insurance-claim.json';

const REMOTE_URL = 'https://example.com/schema/insurance-claim.json';

export async function fetchSchema(): Promise<SchemaSpec> {
  try {
    const res = await fetch(REMOTE_URL, { method: 'GET' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as SchemaSpec;
  } catch {
    return bundled as SchemaSpec;
  }
}
