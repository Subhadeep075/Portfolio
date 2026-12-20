import { AfterViewInit, Component, ElementRef, HostListener, ViewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements AfterViewInit {
  title = 'portfolio';
  showFloatingNav = false;

  @ViewChild('navWrap', { static: true }) navWrap!: ElementRef<HTMLElement>;
  @ViewChild('contentClip', { static: true }) contentClip!: ElementRef<HTMLElement>;

  private clipFrameId: number | null = null;

  ngAfterViewInit(): void {
    this.scheduleClipUpdate();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showFloatingNav = window.scrollY > 40;
    this.scheduleClipUpdate();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.scheduleClipUpdate();
  }

  /**
   * The top nav stays fixed and the page content slides underneath it: whatever part of the content
   * is above the bottom edge of the nav bar is clipped away (the browser scrollbar does the scrolling).
   */
  private scheduleClipUpdate(): void {
    if (typeof window === 'undefined' || this.clipFrameId !== null) {
      return;
    }

    this.clipFrameId = requestAnimationFrame(() => {
      this.clipFrameId = null;
      const nav = this.navWrap.nativeElement;
      const content = this.contentClip.nativeElement;
      // On small screens the top nav is hidden, so nothing is clipped.
      const clip = nav.offsetHeight === 0
        ? 0
        : Math.max(0, nav.getBoundingClientRect().bottom - content.getBoundingClientRect().top);
      content.style.setProperty('--clip-top', clip.toFixed(1) + 'px');
    });
  }
}
