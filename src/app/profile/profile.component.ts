import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Inject,
  EventEmitter,
  Output,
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
  isFixedMode = false;
  fixedLeftPx: number | null = null;

  private positionFrameId: number | null = null;
  private transitionFrameId: number | null = null;

  @Output() fixedModeChange = new EventEmitter<boolean>();

  @ViewChild('containerElement', { static: true })
  containerElement!: ElementRef<HTMLElement>;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.syncProfileState();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.syncProfileState();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.syncProfileState();
  }

  private syncProfileState(): void {
    this.isScrolledDown = window.scrollY > 8;
    const canUseFixedMode = window.innerWidth > 1024;
    const shouldTryFixedMode = this.isScrolledDown && canUseFixedMode;

    if (!shouldTryFixedMode) {
      this.disableFixedMode();
      return;
    }

    if (this.isFixedMode) {
      this.updateFixedMetrics();
      return;
    }

    const profileElement = this.containerElement?.nativeElement;
    if (!profileElement) {
      return;
    }

    const lockStartTopPx = this.getLockTopPx() + 4;
    const currentTopPx = profileElement.getBoundingClientRect().top;
    const shouldLockNow = currentTopPx <= lockStartTopPx;
    if (!shouldLockNow) {
      return;
    }

    const previousTopPx = currentTopPx;
    this.updateFixedMetrics();
    this.setFixedMode(true);
    this.animatePositionChange(previousTopPx);
  }

  private updateFixedMetrics(): void {
    const profileElement = this.containerElement?.nativeElement;
    if (!profileElement) {
      return;
    }

    const anchorElement = profileElement.parentElement as HTMLElement | null;
    const anchorRect = anchorElement?.getBoundingClientRect();
    this.fixedLeftPx = anchorRect?.left ?? profileElement.getBoundingClientRect().left;
  }

  private getLockTopPx(): number {
    const rootFontSize =
      Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    return 1.75 * rootFontSize;
  }

  private disableFixedMode(): void {
    const profileElement = this.containerElement?.nativeElement;
    const previousTopPx = this.isFixedMode
      ? profileElement?.getBoundingClientRect().top ?? null
      : null;

    this.setFixedMode(false);
    this.fixedLeftPx = null;

    if (previousTopPx !== null) {
      this.animatePositionChange(previousTopPx);
    }
  }

  private animatePositionChange(previousTopPx: number): void {
    const profileElement = this.containerElement?.nativeElement;
    if (!profileElement) {
      return;
    }

    this.cancelPositionAnimation();
    this.positionFrameId = requestAnimationFrame(() => {
      const currentTopPx = profileElement.getBoundingClientRect().top;
      const offsetPx = previousTopPx - currentTopPx;

      if (Math.abs(offsetPx) < 0.5) {
        this.positionFrameId = null;
        return;
      }

      profileElement.style.transition = 'none';
      profileElement.style.transform = `translateY(${offsetPx}px)`;
      profileElement.getBoundingClientRect();

      this.transitionFrameId = requestAnimationFrame(() => {
        profileElement.style.transition = '';
        profileElement.style.transform = '';
        this.positionFrameId = null;
        this.transitionFrameId = null;
      });
    });
  }

  private cancelPositionAnimation(): void {
    if (this.positionFrameId !== null) {
      cancelAnimationFrame(this.positionFrameId);
    }

    if (this.transitionFrameId !== null) {
      cancelAnimationFrame(this.transitionFrameId);
    }

    const profileElement = this.containerElement?.nativeElement;
    if (profileElement) {
      profileElement.style.transition = '';
      profileElement.style.transform = '';
    }

    this.positionFrameId = null;
    this.transitionFrameId = null;
  }

  private setFixedMode(isFixed: boolean): void {
    if (this.isFixedMode === isFixed) {
      return;
    }

    this.isFixedMode = isFixed;
    this.fixedModeChange.emit(isFixed);
  }
}
