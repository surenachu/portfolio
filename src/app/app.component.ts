import { Component, HostListener, NgZone, OnDestroy, afterNextRender, inject, signal } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { FeaturesComponent } from './components/features/features.component';
import { ContactComponent } from './components/contact/contact.component';
import { PROFILE } from './data/profile.data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeroComponent, AboutComponent, SkillsComponent, ExperienceComponent, FeaturesComponent, ContactComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnDestroy {
  readonly profile = PROFILE;
  readonly links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#work', label: 'Work' },
    { href: '#contact', label: 'Contact' },
  ];
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly progress = signal(0);

  private zone = inject(NgZone);
  private removeCursor?: () => void;

  constructor() {
    // Cursor spotlight, updated outside Angular so it doesn't trigger change detection
    afterNextRender(() =>
      this.zone.runOutsideAngular(() => {
        const glow = document.querySelector<HTMLElement>('.cursor-glow');
        if (!glow || window.matchMedia('(pointer: coarse)').matches) return;
        const move = (e: PointerEvent) => {
          glow.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
        };
        window.addEventListener('pointermove', move);
        this.removeCursor = () => window.removeEventListener('pointermove', move);
      }),
    );
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const h = document.documentElement;
    this.scrolled.set(h.scrollTop > 30);
    this.progress.set(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
  }

  ngOnDestroy(): void {
    this.removeCursor?.();
  }
}
