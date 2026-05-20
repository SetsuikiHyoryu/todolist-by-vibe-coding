import { BaseComponent } from './base-component.js';
import { store } from '../store.js';

export class TodoForm extends BaseComponent {
  protected css(): string {
    return `
      .form {
        display: flex;
        gap: 8px;
        margin-bottom: 16px;
      }
      input {
        flex: 1;
        padding: 10px 14px;
        border: 1px solid var(--border-color);
        border-radius: 8px;
        font-size: 15px;
        background: var(--bg-primary);
        color: var(--text-primary);
        outline: none;
        transition: border-color 0.2s;
      }
      input:focus {
        border-color: var(--accent);
      }
      input::placeholder {
        color: var(--text-secondary);
      }
      button {
        padding: 10px 20px;
        background: var(--accent);
        color: #fff;
        border: none;
        border-radius: 8px;
        font-size: 15px;
        cursor: pointer;
        transition: background 0.2s;
      }
      button:hover {
        background: var(--accent-hover);
      }
    `;
  }

  protected html(): string {
    return `
      <form class="form">
        <input type="text" placeholder="What needs to be done?" class="input" autofocus required>
        <button type="submit">添加</button>
      </form>
    `;
  }

  protected onMount(): void {
    const form = this.root.querySelector('form')!;
    const input = this.root.querySelector('input')!;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = input.value.trim();
      if (!title) return;
      input.value = '';
      input.focus();
      try {
        await store.addTodo(title);
      } catch (err) {
        console.error('Failed to add todo:', err);
      }
    });
  }
}

customElements.define('todo-form', TodoForm);
