export function toPojo<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T;
}

export function toPojoArray<T>(arr: T[]): T[] {
  return arr.map(toPojo);
}
