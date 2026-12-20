import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Inject,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements AfterViewInit {
  isScrolledDown = false;

  readonly location = 'Bengaluru, India';
  readonly email = 'subhadeep.pal1999@gmail.com';
  readonly emailName = this.email.split('@')[0];
  readonly emailDomain = this.email.split('@')[1];
  // Fill in the url for each profile. An entry with an empty url is shown but is not clickable.
  readonly socials: { kind: 'github' | 'linkedin' | 'facebook' | 'x'; label: string; url: string }[] = [
    { kind: 'github', label: 'GitHub', url: 'https://github.com/Subhadeep075' },
    { kind: 'linkedin', label: 'LinkedIn', url: '' },
    { kind: 'facebook', label: 'Facebook', url: '' },
    { kind: 'x', label: 'X (Twitter)', url: '' }
  ];

  private progressFrameId: number | null = null;


  @ViewChild('containerElement', { static: true })
  containerElement!: ElementRef<HTMLElement>;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.syncProfileState();
    this.scheduleProgressUpdate();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.syncProfileState();
    this.scheduleProgressUpdate();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.syncProfileState();
  }

  /** Avatar position follows the scroll amount (0 to 1) so it moves smoothly in both directions. */
  private scheduleProgressUpdate(): void {
    if (this.progressFrameId !== null) {
      return;
    }

    this.progressFrameId = requestAnimationFrame(() => {
      this.progressFrameId = null;
      const element = this.containerElement?.nativeElement;
      if (!element) {
        return;
      }

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const raw = Math.min(Math.max(window.scrollY / 96, 0), 1);
      const progress = reduceMotion ? (window.scrollY > 8 ? 1 : 0) : raw * raw * (3 - 2 * raw);
      element.style.setProperty('--p', progress.toFixed(3));
    });
  }

  /** The sidebar is plain `position: sticky` (see app.component.css); only the avatar state is tracked here. */
  private syncProfileState(): void {
    this.isScrolledDown = window.scrollY > 8;
  }
}
