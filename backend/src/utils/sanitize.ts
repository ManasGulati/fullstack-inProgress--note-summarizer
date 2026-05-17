export function sanitize(value: any) {
  if (typeof value !== 'string') return value;

  return value.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '').trim();
}
