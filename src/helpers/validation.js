/**
 * @typedef {{
 *   key: string;
 *   label?: string;
 *   required?: boolean;
 *   validate?: (
 *     value: unknown,
 *     allValues: Record<string, unknown>,
 *   ) => string | null | undefined;
 * }} FieldValidationRule
 */

/**
 * Validate a flat values object against declarative rules.
 *
 * @param {Record<string, unknown>} values
 * @param {FieldValidationRule[]} rules
 * @returns {{ ok: boolean; errors: Record<string, string> }}
 */
export function validateForm(values, rules) {
  const errors = {};

  for (const rule of rules) {
    const raw = values[rule.key];
    const label = rule.label ?? rule.key;

    if (rule.required) {
      const empty =
        raw === undefined ||
        raw === null ||
        (typeof raw === "string" && raw.trim() === "") ||
        (typeof raw === "number" && Number.isNaN(raw));
      if (empty) {
        errors[rule.key] = `${label} is required`;
        continue;
      }
    }

    if (typeof rule.validate === "function") {
      const msg = rule.validate(raw, values);
      if (msg) errors[rule.key] = msg;
    }
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
  };
}
