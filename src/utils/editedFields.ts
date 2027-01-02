/**
 * The submitted values of the fields the user actually changed.
 *
 * A form keeps the values from when it opened. Saving the untouched ones would
 * overwrite whatever was changed elsewhere in the meantime.
 *
 * @param initial - Form values when the form opened
 * @param current - Form values now
 * @param submitted - `current` as it will be sent (e.g. trimmed)
 */
export function pickEdited<T extends object>(initial: T, current: T, submitted: T): Partial<T> {
  const edited: Partial<T> = {};
  for (const key of Object.keys(submitted) as (keyof T)[]) {
    if (current[key] !== initial[key]) {
      edited[key] = submitted[key];
    }
  }
  return edited;
}
