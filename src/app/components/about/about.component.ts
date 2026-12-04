import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { PROFILE } from '../../data/profile.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section class="section" id="about">
      <div class="container about">
        <div appReveal>
          <p class="section__kicker">01 · About</p>
          <h2 class="section__title">Turning complex rules into <span class="gradient-text">clear, reliable UI</span>.</h2>
        </div>
        <div class="about__text" appReveal [revealStagger]="0.12">
          @for (p of profile.about; track $index) {
            <p>{{ p }}</p>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about { display: grid; grid-template-columns: 1fr 1.2fr; gap: 64px; align-items: start; }
    .about__text p { color: var(--muted); font-size: 1.12rem; margin-bottom: 18px; }
    @media (max-width: 860px) { .about { grid-template-columns: 1fr; gap: 24px; } }
  `],
})
export class AboutComponent {
  readonly profile = PROFILE;
}
