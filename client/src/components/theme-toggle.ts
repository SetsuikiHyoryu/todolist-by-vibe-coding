import { BaseComponent } from './base-component.js';
import { getCurrentTheme, toggleTheme } from '../theme.js';

export class ThemeToggle extends BaseComponent {
  protected css(): string {
    return `
      .toggle {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      button {
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: 20px;
        padding: 6px 16px;
        cursor: pointer;
        color: var(--text-primary);
        font-size: 14px;
        transition: background 0.2s;
      }
      button:hover {
        opacity: 0.85;
      }
      .label {
        font-size: 12px;
        color: var(--text-secondary);
      }
    `;
  }

  protected html(): string {
    const theme = getCurrentTheme();
    const next = theme === 'dark' ? '浅色' : '深色';
    return `
      <div class="toggle">
        <span class="label">${theme === 'dark' ? '🌙' : '☀️'}</span>
        <button>${next}模式</button>
      </div>
    `;
  }

  protected onMount(): void {
    this.root.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON') {
        toggleTheme();
        this.refresh();
      }
    });
  }
}

customElements.define('theme-toggle', ThemeToggle);
