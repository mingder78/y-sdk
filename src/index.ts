export type Item = {
  id: string;
  data: any;
};

export class SimpleCRUD<T extends Item> {
  private store = new Map<string, T>();

  // Create
  create(item: T): T {
    if (this.store.has(item.id)) {
      throw new Error(`Item with id '${item.id}' already exists`);
    }
    this.store.set(item.id, item);
    return item;
  }

  // Read
  read(id: string): T | undefined {
    return this.store.get(id);
  }

  // Update
  update(id: string, partial: Partial<Omit<T, "id">>): T {
    const existing = this.store.get(id);
    if (!existing) {
      throw new Error(`Item with id '${id}' not found`);
    }

    const updated = { ...existing, ...partial } as T;
    this.store.set(id, updated);
    return updated;
  }

  // Delete
  delete(id: string): boolean {
    return this.store.delete(id);
  }

  // List all
  list(): T[] {
    return Array.from(this.store.values());
  }
}

