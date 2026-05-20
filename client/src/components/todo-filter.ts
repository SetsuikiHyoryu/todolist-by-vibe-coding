import { BaseComponent } from './base-component.js';
import { store } from '../store.js';

export class TodoFilter extends BaseComponent {
  protected css(): string {
    return `
      .filter {
        display: flex;
        gap: 6px;
        margin-bottom: 12px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--border-color);
      }
      button {
        padding: 6px 14px;
        border: 1px solid var(--border-color);
        border-radius: 16px;
        font-size: 13px;
        cursor: pointer;
        background: var(--bg-secondary);
        color: var(--text-secondary);
        transition: all 0.2s;
      }
      button.active {
        background: var(--accent);
        color: #fff;
        border-color: var(--accent);
      }
      button:hover:not(.active) {
        border-color: var(--accent);
        color: var(--accent);
      }
    `;
  }

  protected html(): string {
    const current = store.filter;
    return `
      <div class="filter">
        <button class="${current === 'all' ? 'active' : ''}" data-filter="all">全部</button>
        <button class="${current === 'active' ? 'active' : ''}" data-filter="active">进行中</button>
        <button class="${current === 'completed' ? 'active' : ''}" data-filter="completed">已完成</button>
      </div>
    `;
  }

  protected onMount(): void {
    this.root.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' && target.dataset.filter) {
        store.setFilter(target.dataset.filter as 'all' | 'active' | 'completed');
      }
    });

    store.subscribe(() => this.refresh());
  }
}

customElements.define('todo-filter', TodoFilter);
