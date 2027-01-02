/**
 * The submitted values of the fields the user edited.
 *
 * A form keeps the values from when it opened. Saving the untouched ones would
 * overwrite whatever was changed elsewhere in the meantime.
 *
 * `edited` holds every field the user touched, including one set back to its
 * original value: an earlier save may have been applied with only its response
 * lost, so that value still has to be sent.
 */
export function pickEdited<T extends object>(
  submitted: T,
  edited: ReadonlySet<keyof T>
): Partial<T> {
  const picked: Partial<T> = {};
  for (const key of edited) {
    picked[key] = submitted[key];
  }
  return picked;
}
