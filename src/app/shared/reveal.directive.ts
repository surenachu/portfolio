import { Directive, ElementRef, Input, OnDestroy, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Fades and slides an element (or its children, with `revealStagger`) into view on scroll.
 * Usage: <div appReveal></div>  or  <ul appReveal [revealStagger]="0.08">
 */
@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements OnDestroy {
  @Input() revealStagger = 0;
  @Input() revealY = 40;
  @Input() revealDelay = 0;

  private el = inject(ElementRef<HTMLElement>);
  private tween?: gsap.core.Tween;

  constructor() {
    afterNextRender(() => {
      const host = this.el.nativeElement as HTMLElement;
      const targets = this.revealStagger ? Array.from(host.children) : host;
      this.tween = gsap.from(targets, {
        y: this.revealY,
        opacity: 0,
        duration: 0.9,
        delay: this.revealDelay,
        ease: 'power3.out',
        stagger: this.revealStagger,
        scrollTrigger: { trigger: host, start: 'top 85%', once: true },
      });
    });
  }

  ngOnDestroy(): void {
    this.tween?.scrollTrigger?.kill();
    this.tween?.kill();
  }
}
