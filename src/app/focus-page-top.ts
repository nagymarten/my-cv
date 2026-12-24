/** Moves the keyboard to the header, so that the next Tab goes on from the top of the page. */
export function focusPageTop() {
  document.querySelector<HTMLElement>('app-header')?.focus({ preventScroll: true });
}
