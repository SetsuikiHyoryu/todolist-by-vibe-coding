import { Todo } from './types/todo.js';
import * as api from './api.js';

type Listener = () => void;
type Filter = 'all' | 'active' | 'completed';

class Store {
  private todos: Todo[] = [];
  private listeners: Set<Listener> = new Set();
  private _filter: Filter = 'all';

  get filter(): Filter {
    return this._filter;
  }

  setFilter(f: Filter): void {
    this._filter = f;
    this.notify();
  }

  getFilteredTodos(): Todo[] {
    switch (this._filter) {
      case 'active':
        return this.todos.filter((t) => t.completed === 0);
      case 'completed':
        return this.todos.filter((t) => t.completed === 1);
      default:
        return [...this.todos];
    }
  }

  async loadTodos(): Promise<void> {
    this.todos = await api.getTodos();
    this.notify();
  }

  async addTodo(title: string): Promise<void> {
    const todo = await api.createTodo(title);
    this.todos.unshift(todo);
    this.notify();
  }

  async toggleTodo(id: number): Promise<void> {
    const todo = await api.toggleTodo(id);
    const idx = this.todos.findIndex((t) => t.id === id);
    if (idx !== -1) this.todos[idx] = todo;
    this.notify();
  }

  async updateTodo(id: number, title: string): Promise<void> {
    await api.updateTodo(id, title);
    const idx = this.todos.findIndex((t) => t.id === id);
    if (idx !== -1) this.todos[idx] = { ...this.todos[idx], title };
    this.notify();
  }

  async deleteTodo(id: number): Promise<void> {
    await api.deleteTodo(id);
    this.todos = this.todos.filter((t) => t.id !== id);
    this.notify();
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn());
  }
}

export const store = new Store();
