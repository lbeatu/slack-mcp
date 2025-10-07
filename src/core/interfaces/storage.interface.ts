export interface IStorageService<T = any> {
  get(key: string): T | undefined;
  set(key: string, value: T): void;
  delete(key: string): boolean;
  cleanup?(): void;
}
