import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { SKILLS } from '../../data/profile.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section class="section" id="skills">
      <div class="container">
        <div appReveal>
          <p class="section__kicker">02 · Skills</p>
          <h2 class="section__title">The toolkit</h2>
        </div>

        <div class="marquee" aria-hidden="true">
          <div class="marquee__track">
            @for (s of marqueeItems; track $index) {
              <span>{{ s }}</span><span class="sep">✦</span>
            }
          </div>
        </div>

        <div class="grid" appReveal [revealStagger]="0.1">
          @for (g of skills; track g.title) {
            <article class="card skill" (pointermove)="glow($event)">
              <div class="skill__icon">{{ g.icon }}</div>
              <h3>{{ g.title }}</h3>
              <ul>
                @for (item of g.items; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
    .skill h3 { font-size: 1.25rem; margin: 14px 0 16px; }
    .skill__icon { width: 46px; height: 46px; display: grid; place-items: center; border-radius: 12px;
      font-size: 1.3rem; background: linear-gradient(135deg, var(--accent), var(--accent-2)); }
    ul { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; }
    li { font-size: 0.85rem; padding: 6px 12px; border-radius: 999px; border: 1px solid var(--line);
      background: rgba(255,255,255,0.03); }
    .marquee { overflow: hidden; margin: 8px 0 48px; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
    .marquee__track { display: flex; gap: 28px; width: max-content; animation: marquee 40s linear infinite;
      font-size: clamp(1.6rem, 4vw, 3rem); font-weight: 800; color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,0.25); }
    .marquee__track .sep { -webkit-text-stroke: 0; color: var(--accent); }
    @keyframes marquee { to { transform: translateX(-50%); } }
  `],
})
export class SkillsComponent {
  readonly skills = SKILLS;
  readonly marqueeItems = (() => {
    const list = ['Angular', 'TypeScript', 'RxJS', 'ag-Grid', 'NgRx', 'Formly', 'SCSS', 'GSAP', 'Three.js'];
    return [...list, ...list];
  })();

  /** Moves the card's spotlight to follow the pointer. */
  glow(e: PointerEvent): void {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
}
