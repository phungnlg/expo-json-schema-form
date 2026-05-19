export type FieldType = 'text' | 'textarea' | 'number' | 'radio' | 'date' | 'file' | 'image';

export interface FieldSpec {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: { label: string; value: string }[];
  placeholder?: string;
  accept?: string[];
}

export interface StepSpec {
  title: string;
  fields: FieldSpec[];
}

export interface SchemaSpec {
  title: string;
  version: string;
  steps: StepSpec[];
}

export interface DocumentRef {
  uri: string;
  name: string;
  mime: string;
}

export interface RequestRecord {
  id: string;
  title: string;
  createdAt: number;
  status: 'submitted' | 'processing' | 'approved' | 'rejected';
  fields: Record<string, unknown>;
  documents: DocumentRef[];
}
