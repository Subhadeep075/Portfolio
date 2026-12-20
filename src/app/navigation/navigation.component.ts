import { Component, Inject, Input, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

type NavigationVariant = 'top' | 'floating';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.css'
})
export class NavigationComponent {
  @Input() variant: NavigationVariant = 'top';

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  navLinks = [
    { label: 'Home', route: '/', icon: 'home', exact: true },
    { label: 'Resume', route: '/resume', icon: 'resume', exact: false },
    { label: 'Portfolio', route: '/portfolio', icon: 'portfolio', exact: false },
    { label: 'Contact', route: '/contact', icon: 'contact', exact: false },
  ];

  onFloatingNavClick(route: string, event: MouseEvent): void {
    event.preventDefault();

    if (this.isCurrentRoute(route)) {
      this.scrollToTop();
      return;
    }

    this.router.navigateByUrl(route).then(() => {
      this.scrollToTop();
    });
  }

  private isCurrentRoute(route: string): boolean {
    return this.router.url.split('?')[0].split('#')[0] === route;
  }

  private scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }

}
