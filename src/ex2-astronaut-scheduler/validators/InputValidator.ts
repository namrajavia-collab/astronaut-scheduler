export function validateNonEmpty(arg: string, name: string) {
  if (!arg || arg.trim().length === 0) throw new Error(`${name} required`);
}
