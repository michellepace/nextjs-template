import { useSyncExternalStore } from "react";

interface InMemoryStore<Value> {
  useValue: () => Value | null;
  update: (change: (value: Value) => Value) => void;
}

export function createInMemoryStore<Value>(
  createInitial: () => Value,
): InMemoryStore<Value> {
  let value: Value | undefined;
  const listeners = new Set<() => void>();

  function read(): Value {
    value ??= createInitial();
    return value;
  }

  function subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  return {
    useValue: () => useSyncExternalStore(subscribe, read, () => null),
    update: (change) => {
      value = change(read());
      for (const listener of listeners) listener();
    },
  };
}
