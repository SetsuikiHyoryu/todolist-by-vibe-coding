import { BaseComponent } from './base-component.js';
import { store } from '../store.js';

export class TodoList extends BaseComponent {
  private unsub: (() => void) | null = null;

  protected css(): string {
    return `
      .list {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      .empty {
        text-align: center;
        padding: 40px 20px;
        color: var(--text-secondary);
        font-size: 15px;
      }
    `;
  }

  protected html(): string {
    const todos = store.getFilteredTodos();
    if (todos.length === 0) {
      return '<p class="empty">暂无任务，添加一条吧</p>';
    }
    return `
      <ul class="list">
        ${todos
          .map(
            (t) =>
              `<todo-item data-id="${t.id}" data-title="${this.escape(t.title)}" data-completed="${t.completed}"></todo-item>`
          )
          .join('')}
      </ul>
    `;
  }

  protected onMount(): void {
    this.unsub = store.subscribe(() => this.refresh());

    this.root.addEventListener('todo-toggle', (e: Event) => {
      const { id } = (e as CustomEvent).detail as { id: number };
      store.toggleTodo(id).catch((err) => console.error('Toggle failed:', err));
    });

    this.root.addEventListener('todo-delete', (e: Event) => {
      const { id } = (e as CustomEvent).detail as { id: number };
      store.deleteTodo(id).catch((err) => console.error('Delete failed:', err));
    });

    this.root.addEventListener('todo-update', (e: Event) => {
      const { id, title } = (e as CustomEvent).detail as { id: number; title: string };
      store.updateTodo(id, title).catch((err) => console.error('Update failed:', err));
    });
  }

  protected onCleanup(): void {
    this.unsub?.();
  }
}

customElements.define('todo-list', TodoList);
