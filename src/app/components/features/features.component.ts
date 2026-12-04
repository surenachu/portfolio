import { Component } from '@angular/core';
import { gsap } from 'gsap';
import { RevealDirective } from '../../shared/reveal.directive';
import { FEATURES } from '../../data/profile.data';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section class="section" id="work">
      <div class="container">
        <div appReveal>
          <p class="section__kicker">04 · Work</p>
          <h2 class="section__title">Features I've built</h2>
        </div>
        <div class="grid" appReveal [revealStagger]="0.08">
          @for (f of features; track f.title; let i = $index) {
            <article class="card feature" (pointermove)="tilt($event)" (pointerleave)="reset($event)">
              <span class="feature__num">{{ (i + 1).toString().padStart(2, '0') }}</span>
              <h3>{{ f.title }}</h3>
              <p>{{ f.description }}</p>
              <div class="tags">
                @for (t of f.tags; track t) {
                  <span>{{ t }}</span>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; perspective: 1000px; }
    .feature { transform-style: preserve-3d; will-change: transform; }
    .feature__num { font-size: 2.6rem; font-weight: 800; color: transparent; -webkit-text-stroke: 1px var(--accent); }
    h3 { font-size: 1.2rem; margin: 10px 0; }
    p { color: var(--muted); }
    .tags { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 18px; }
    .tags span { font-size: 0.78rem; padding: 4px 10px; border-radius: 6px; border: 1px solid var(--line); }
  `],
})
export class FeaturesComponent {
  readonly features = FEATURES;

  /** 3D tilt that follows the pointer. */
  tilt(e: PointerEvent): void {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
    gsap.to(el, { rotateY: x * 10, rotateX: -y * 10, duration: 0.4, ease: 'power2.out' });
  }

  reset(e: PointerEvent): void {
    gsap.to(e.currentTarget as HTMLElement, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out' });
  }
}
