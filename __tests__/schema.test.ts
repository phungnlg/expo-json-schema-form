import { validateField, validateStep } from '../src/schema/validator';
import schema from '../schemas/insurance-claim.json';

describe('validator', () => {
  it('flags missing required text', () => {
    expect(validateField({ key: 'a', label: 'A', type: 'text', required: true }, '')).toMatch(/required/);
  });
  it('passes filled text', () => {
    expect(validateField({ key: 'a', label: 'A', type: 'text', required: true }, 'x')).toBeNull();
  });
  it('rejects non-numeric in number field', () => {
    expect(validateField({ key: 'n', label: 'N', type: 'number' }, 'abc')).toMatch(/number/);
  });
  it('collects multiple step errors', () => {
    const step = schema.steps[0];
    const errs = validateStep(step as any, {});
    expect(errs.length).toBe(3);
  });
});
