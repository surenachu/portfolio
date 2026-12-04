import { Component, ElementRef, NgZone, OnDestroy, afterNextRender, inject, signal } from '@angular/core';
import { gsap } from 'gsap';
import { HeroSceneComponent } from '../hero-scene/hero-scene.component';
import { PROFILE } from '../../data/profile.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [HeroSceneComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements OnDestroy {
  readonly profile = PROFILE;
  readonly typed = signal('');
  readonly counts = signal(PROFILE.stats.map(() => 0));

  private el = inject(ElementRef<HTMLElement>);
  private zone = inject(NgZone);
  private timer?: ReturnType<typeof setTimeout>;
  private ctx?: gsap.Context;

  constructor() {
    afterNextRender(() => {
      this.startTyping();
      this.ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        tl.from('.hero__eyebrow', { y: 20, opacity: 0, duration: 0.6 })
          .from('.hero__name .char', { yPercent: 120, opacity: 0, stagger: 0.035, duration: 0.9 }, '-=0.3')
          .from('.hero__role', { y: 20, opacity: 0, duration: 0.6 }, '-=0.5')
          .from('.hero__tagline', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
          .from('.hero__cta > *', { y: 20, opacity: 0, stagger: 0.1, duration: 0.6 }, '-=0.4')
          .from('.stat', { y: 30, opacity: 0, stagger: 0.08, duration: 0.6 }, '-=0.3');

        const obj = { p: 0 };
        gsap.to(obj, {
          p: 1,
          duration: 2,
          delay: 1.2,
          ease: 'power2.out',
          onUpdate: () => this.counts.set(PROFILE.stats.map((s) => Math.round(s.value * obj.p))),
        });
      }, this.el.nativeElement);
    });
  }

  get nameChars(): string[] {
    return this.profile.name.split('');
  }

  private startTyping(): void {
    const roles = this.profile.roles;
    let r = 0;
    let i = 0;
    let deleting = false;
    const tick = () => {
      const word = roles[r];
      i += deleting ? -1 : 1;
      this.typed.set(word.slice(0, i));
      let delay = deleting ? 40 : 85;
      if (!deleting && i === word.length) {
        deleting = true;
        delay = 1600;
      } else if (deleting && i === 0) {
        deleting = false;
        r = (r + 1) % roles.length;
        delay = 300;
      }
      this.timer = setTimeout(tick, delay);
    };
    tick();
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
    this.ctx?.revert();
  }
}
