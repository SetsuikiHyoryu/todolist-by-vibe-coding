export abstract class BaseComponent extends HTMLElement {
  protected root!: ShadowRoot;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: 'open' });
  }

  protected abstract css(): string;
  protected abstract html(): string;

  protected refresh(): void {
    this.root.innerHTML = `<style>${this.css()}</style>${this.html()}`;
  }

  connectedCallback(): void {
    this.refresh();
    this.onMount();
  }

  disconnectedCallback(): void {
    this.onCleanup();
  }

  protected onMount(): void {}
  protected onCleanup(): void {}

  protected escape(str: string): string {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
}
