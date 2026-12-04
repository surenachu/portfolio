import { Component, signal } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { PROFILE } from '../../data/profile.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section class="section contact" id="contact">
      <div class="container" appReveal>
        <p class="section__kicker">05 · Contact</p>
        <h2 class="contact__title">Let's build something <span class="gradient-text">great</span>.</h2>
        <p class="contact__text">Open to front-end and Angular roles. The fastest way to reach me is email or LinkedIn.</p>

        <button class="contact__email" (click)="copy()">
          {{ profile.email }}
          <span>{{ copied() ? 'Copied ✓' : 'Click to copy' }}</span>
        </button>

        <div class="contact__links">
          <a class="btn btn--primary" [href]="'mailto:' + profile.email">Email me</a>
          <a class="btn btn--ghost" [href]="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
          <a class="btn btn--ghost" [href]="profile.github" target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
      <footer class="container footer">
        <span>© {{ year }} {{ profile.name }}</span>
        <span>Built with Angular, GSAP & Three.js</span>
      </footer>
    </section>
  `,
  styles: [`
    .contact { text-align: center; padding-bottom: 32px; }
    .contact__title { font-size: clamp(2.4rem, 7vw, 5.5rem); font-weight: 800; letter-spacing: -0.03em; line-height: 1.05; }
    .contact__text { color: var(--muted); margin: 18px auto 32px; max-width: 520px; }
    .contact__email { font: inherit; font-size: clamp(1.1rem, 3vw, 1.6rem); font-weight: 600; color: var(--text); background: none;
      border: none; border-bottom: 2px solid var(--accent); padding: 6px 4px; cursor: pointer; display: inline-flex; flex-direction: column; gap: 4px; }
    .contact__email span { font-size: 0.75rem; color: var(--muted); font-weight: 400; }
    .contact__links { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin-top: 36px; }
    .footer { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-top: 120px; padding-top: 24px;
      border-top: 1px solid var(--line); color: var(--muted); font-size: 0.85rem; }
  `],
})
export class ContactComponent {
  readonly profile = PROFILE;
  readonly year = new Date().getFullYear();
  readonly copied = signal(false);

  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      window.location.href = `mailto:${this.profile.email}`;
    }
  }
}
