import { Component, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RevealDirective } from '../../shared/reveal.directive';
import { EXPERIENCE } from '../../data/profile.data';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section class="section" id="experience">
      <div class="container">
        <div appReveal>
          <p class="section__kicker">03 · Experience</p>
          <h2 class="section__title">Where I've built things</h2>
        </div>

        <div class="timeline">
          <div class="timeline__rail"><div class="timeline__fill"></div></div>
          @for (job of jobs; track job.company; let first = $first) {
            <article class="job" appReveal [revealY]="60">
              <span class="job__dot" [class.job__dot--live]="first"></span>
              <div class="card">
                <header>
                  <div>
                    <h3>{{ job.role }}</h3>
                    <p class="job__company">{{ job.company }}</p>
                  </div>
                  <div class="job__meta">
                    <span>{{ job.period }}</span>
                    <span>{{ job.location }}</span>
                  </div>
                </header>
                <p class="job__summary">{{ job.summary }}</p>
                <ul>
                  @for (h of job.highlights; track h) {
                    <li>{{ h }}</li>
                  }
                </ul>
                <div class="tags">
                  @for (t of job.tags; track t) {
                    <span>{{ t }}</span>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .timeline { position: relative; padding-left: 44px; }
    .timeline__rail { position: absolute; left: 11px; top: 0; bottom: 0; width: 2px; background: var(--line); border-radius: 2px; }
    .timeline__fill { position: absolute; inset: 0; background: linear-gradient(var(--accent), var(--accent-2)); transform-origin: top; transform: scaleY(0); }
    .job { position: relative; margin-bottom: 28px; }
    .job__dot { position: absolute; left: -40px; top: 28px; width: 16px; height: 16px; border-radius: 50%;
      background: var(--bg); border: 3px solid var(--accent-2); }
    .job__dot--live { border-color: var(--accent); box-shadow: 0 0 0 6px rgba(221,0,49,0.2); }
    header { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
    h3 { font-size: 1.3rem; }
    .job__company { color: var(--accent); font-weight: 600; }
    .job__meta { display: flex; flex-direction: column; align-items: flex-end; color: var(--muted); font-size: 0.9rem; }
    .job__summary { color: var(--muted); margin: 14px 0; }
    ul { padding-left: 18px; display: grid; gap: 6px; }
    li::marker { color: var(--accent); }
    .tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
    .tags span { font-size: 0.8rem; padding: 4px 10px; border-radius: 6px; background: rgba(124,92,255,0.15); color: #c9bcff; }
    @media (max-width: 640px) { .job__meta { align-items: flex-start; } }
  `],
})
export class ExperienceComponent implements OnDestroy {
  readonly jobs = EXPERIENCE;
  private el = inject(ElementRef<HTMLElement>);
  private ctx?: gsap.Context;

  constructor() {
    afterNextRender(() => {
      this.ctx = gsap.context(() => {
        // The timeline line fills as you scroll through the section
        gsap.to('.timeline__fill', {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: true },
        });
      }, this.el.nativeElement);
    });
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
