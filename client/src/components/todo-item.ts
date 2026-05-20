import { BaseComponent } from './base-component.js';

export class TodoItem extends BaseComponent {
  private editing = false;

  get todoId(): number {
    return Number(this.dataset.id);
  }

  get title(): string {
    return this.dataset.title ?? '';
  }

  get completed(): boolean {
    return this.dataset.completed === '1';
  }

  static get observedAttributes(): string[] {
    return ['data-id', 'data-title', 'data-completed'];
  }

  attributeChangedCallback(): void {
    if (this.isConnected) {
      this.refresh();
    }
  }

  protected css(): string {
    return `
      li {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 0;
        border-bottom: 1px solid var(--border-color);
      }
      li:last-child {
        border-bottom: none;
      }
      .checkbox {
        width: 20px;
        height: 20px;
        cursor: pointer;
        accent-color: var(--accent);
        flex-shrink: 0;
      }
      .title {
        flex: 1;
        font-size: 15px;
        color: var(--text-primary);
        word-break: break-word;
      }
      .title.completed {
        text-decoration: line-through;
        color: var(--text-secondary);
      }
      .edit-input {
        flex: 1;
        padding: 6px 10px;
        border: 1px solid var(--accent);
        border-radius: 6px;
        font-size: 15px;
        background: var(--bg-primary);
        color: var(--text-primary);
        outline: none;
      }
      .edit-btn, .delete-btn {
        padding: 4px 10px;
        border: 1px solid var(--border-color);
        border-radius: 6px;
        font-size: 12px;
        cursor: pointer;
        background: var(--bg-secondary);
        color: var(--text-secondary);
        transition: all 0.2s;
        flex-shrink: 0;
      }
      .edit-btn:hover {
        border-color: var(--accent);
        color: var(--accent);
      }
      .delete-btn:hover {
        border-color: var(--danger);
        color: var(--danger);
      }
    `;
  }

  protected html(): string {
    if (this.editing) {
      return `
        <li>
          <input type="text" class="edit-input" value="${this.escape(this.title)}">
          <button class="delete-btn" data-action="cancel">取消</button>
        </li>
      `;
    }
    return `
      <li>
        <input type="checkbox" class="checkbox" data-action="toggle" ${this.completed ? 'checked' : ''}>
        <span class="title ${this.completed ? 'completed' : ''}">${this.escape(this.title)}</span>
        ${!this.completed ? `<button class="edit-btn" data-action="edit">编辑</button>` : ''}
        <button class="delete-btn" data-action="delete">删除</button>
      </li>
    `;
  }

  protected onMount(): void {
    this.root.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const action = target.dataset.action;
      if (!action) return;

      switch (action) {
        case 'toggle':
          this.dispatchEvent(
            new CustomEvent('todo-toggle', { detail: { id: this.todoId }, bubbles: true, composed: true })
          );
          break;
        case 'edit':
          this.editing = true;
          this.refresh();
          this.focusInput();
          break;
        case 'delete':
          this.dispatchEvent(
            new CustomEvent('todo-delete', { detail: { id: this.todoId }, bubbles: true, composed: true })
          );
          break;
        case 'cancel':
          this.editing = false;
          this.refresh();
          break;
      }
    });

    this.root.addEventListener('keydown', (e: Event) => {
      if (!this.editing) return;
      const ke = e as KeyboardEvent;
      if (ke.key === 'Enter') {
        const input = this.root.querySelector('.edit-input') as HTMLInputElement;
        const title = input.value.trim();
        if (title && title !== this.title) {
          this.dispatchEvent(
            new CustomEvent('todo-update', { detail: { id: this.todoId, title }, bubbles: true, composed: true })
          );
        }
        this.editing = false;
        this.refresh();
      } else if (ke.key === 'Escape') {
        this.editing = false;
        this.refresh();
      }
    });
  }

  private focusInput(): void {
    requestAnimationFrame(() => {
      const input = this.root.querySelector('.edit-input') as HTMLInputElement;
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    });
  }
}

customElements.define('todo-item', TodoItem);
