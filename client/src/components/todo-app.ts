import { BaseComponent } from './base-component.js';

export class TodoApp extends BaseComponent {
  protected css(): string {
    return `
      :host {
        display: block;
        max-width: 540px;
        margin: 0 auto;
        padding: 24px;
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 24px;
      }
      h1 {
        margin: 0;
        font-size: 28px;
        font-weight: 700;
        color: var(--text-primary);
      }
    `;
  }

  protected html(): string {
    return `
      <header>
        <h1>Todolist</h1>
        <theme-toggle></theme-toggle>
      </header>
      <main>
        <todo-form></todo-form>
        <todo-filter></todo-filter>
        <todo-list></todo-list>
      </main>
    `;
  }
}

customElements.define('todo-app', TodoApp);
