import {
  afterNextRender,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  numberAttribute,
} from '@angular/core';

const ENTER = ['animate-enter', 'fade-in-10', 'zoom-in-50', 'animate-duration-1000'];
const LEAVE = ['animate-leave', 'fade-out-0'];

/** Keeps an element hidden while it is below the window; above the window it is simply visible. */
@Directive({
  selector: '[appRevealOnScroll]',
  host: { class: 'reveal-on-scroll', '(animationend)': 'clearAnimation($event)' },
})
export class RevealOnScroll {
  readonly threshold = input(0.5, { transform: numberAttribute });

  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private shown = false;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      this.element.style.opacity = '0';
      const observer = new IntersectionObserver(
        ([entry]) =>
          entry.isIntersecting ? this.show(entry.boundingClientRect.bottom > 0) : this.hide(),
        // The top margin reports a jump past; in a frame it only counts with the document as root.
        {
          root: this.element.ownerDocument,
          rootMargin: '1000000px 0px 0px 0px',
          threshold: this.threshold(),
        },
      );
      observer.observe(this.element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected clearAnimation(event: Event) {
    if (event.target === this.element) {
      this.element.classList.remove(...ENTER, ...LEAVE);
    }
  }

  private show(animate: boolean) {
    if (this.shown) return;
    this.shown = true;
    this.element.style.opacity = '';
    this.element.classList.remove(...LEAVE);
    if (animate) {
      this.element.classList.add(...ENTER);
    }
  }

  private hide() {
    if (!this.shown) return;
    this.shown = false;
    this.element.style.opacity = '0';
    this.element.classList.remove(...ENTER);
    this.element.classList.add(...LEAVE);
  }
}
