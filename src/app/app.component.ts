import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'portfolio';
  showFloatingNav = false;
  isProfileFixed = false;
  fixedDetailLeftPx: number | null = null;
  fixedDetailWidthPx: number | null = null;

  @ViewChild('pageContent', { static: true })
  pageContent!: ElementRef<HTMLElement>;

  onProfileFixedModeChange(isFixed: boolean): void {
    if (isFixed) {
      this.updateFixedDetailMetrics();
    }

    this.isProfileFixed = isFixed;

    if (!isFixed) {
      this.fixedDetailLeftPx = null;
      this.fixedDetailWidthPx = null;
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showFloatingNav = window.scrollY > 40;
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (this.isProfileFixed) {
      this.updateFixedDetailMetrics();
    }
  }

  private updateFixedDetailMetrics(): void {
    const pageElement = this.pageContent?.nativeElement;
    const profileHost = pageElement?.querySelector('app-profile');
    if (!pageElement || !profileHost) {
      return;
    }

    const pageRect = pageElement.getBoundingClientRect();
    const profileRect = profileHost.getBoundingClientRect();
    const pageStyles = getComputedStyle(pageElement);
    const columnGap = Number.parseFloat(pageStyles.columnGap || pageStyles.gap) || 0;

    this.fixedDetailLeftPx = profileRect.right + columnGap;
    this.fixedDetailWidthPx = Math.max(0, pageRect.right - this.fixedDetailLeftPx);
  }

}
