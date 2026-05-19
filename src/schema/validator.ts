import type { StepSpec, FieldSpec } from './types';

export function validateField(field: FieldSpec, value: unknown): string | null {
  if (field.required) {
    if (value === undefined || value === null || value === '') return `${field.label} is required`;
    if (Array.isArray(value) && value.length === 0) return `${field.label} is required`;
  }
  if (field.type === 'number' && value !== undefined && value !== '' && Number.isNaN(Number(value))) {
    return `${field.label} must be a number`;
  }
  return null;
}

export function validateStep(step: StepSpec, draft: Record<string, unknown>): string[] {
  return step.fields
    .map((f) => validateField(f, draft[f.key]))
    .filter((m): m is string => m !== null);
}
