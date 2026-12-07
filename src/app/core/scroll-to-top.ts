/**
 * Lleva el contenido de la app hasta arriba.
 * El scroll principal vive en `.main-layout__outlet` (no en window), por eso
 * se desplazan ambos para cubrir vistas dentro y fuera del layout.
 */
export function scrollAppToTop(behavior: ScrollBehavior = 'auto'): void {
  if (typeof window === 'undefined') {
    return;
  }
  document.querySelector<HTMLElement>('.main-layout__outlet')?.scrollTo({ top: 0, behavior });
  window.scrollTo({ top: 0, behavior });
}
