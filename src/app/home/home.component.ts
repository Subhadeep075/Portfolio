import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { Subscription } from 'rxjs';

declare const Swiper: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  testimonials = [
    {
      name: 'Sanjay Mallik',
      message: 'A skilled professional with strong technical expertise, excellent problem-solving abilities, and a collaborative approach to delivering quality solutions. His dedication, communication, and teamwork make him a valuable asset to any organization.',
      image: '/assets/SanjayAdityaMallik.png',
      bg: '#cfe3e3',
    },
    {
      name: 'Delaylala',
      message: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quos explicabo quae sapiente provident totam.',
      image: '/assets/SanjayAdityaMallikCentreHead.png',
      fit: 'xMidYMid slice',
    },
    {
      name: 'Tanya Ruiz',
      message: 'Felecia was hired to create a corporate identity. We were very pleased with the work done. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quos explicabo quae sapiente provident totam.',
      image: '/assets/avatar-4.jpg',
    },
    {
      name: 'Thomas Castro',
      message: 'Thanks to the skill of Felecia, we have a design that we can be proud of.',
      image: '/assets/avatar-4.jpg',
    },
  ];

  expandedReviews = new Set<number>();
  truncatedReviews = new Set<number>();
  expandedServiceCards = new Set<number>();
  truncatedServiceCards = new Set<number>();

  @ViewChildren('reviewCaption') reviewCaptions!: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('serviceDescription')
  serviceDescriptions!: QueryList<ElementRef<HTMLElement>>;

  private testimonialSwiper: any;
  private captionChangesSub?: Subscription;
  private serviceDescriptionChangesSub?: Subscription;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.initializeTestimonialSwiper();
    this.captionChangesSub = this.reviewCaptions.changes.subscribe(() => {
      this.detectTruncatedReviews();
    });
    this.serviceDescriptionChangesSub = this.serviceDescriptions.changes.subscribe(() => {
      this.detectTruncatedServiceDescriptions();
    });
    setTimeout(() => {
      this.detectTruncatedReviews();
      this.detectTruncatedServiceDescriptions();
    });
  }

  ngOnDestroy(): void {
    this.testimonialSwiper?.destroy(true, true);
    this.testimonialSwiper = null;
    this.captionChangesSub?.unsubscribe();
    this.serviceDescriptionChangesSub?.unsubscribe();
  }

  toggleReview(index: number): void {
    if (!this.shouldShowReadMore(index)) {
      return;
    }

    if (this.expandedReviews.has(index)) {
      this.expandedReviews.delete(index);
    } else {
      this.expandedReviews.add(index);
    }

    setTimeout(() => {
      this.testimonialSwiper?.update();
      this.detectTruncatedReviews();
    });
  }

  isExpanded(index: number): boolean {
    return this.expandedReviews.has(index);
  }

  shouldShowReadMore(index: number): boolean {
    return this.truncatedReviews.has(index);
  }

  toggleServiceCard(index: number): void {
    if (!this.shouldShowServiceReadMore(index)) {
      return;
    }

    if (this.expandedServiceCards.has(index)) {
      this.expandedServiceCards.delete(index);
    } else {
      this.expandedServiceCards.add(index);
    }

    setTimeout(() => {
      this.detectTruncatedServiceDescriptions();
      this.testimonialSwiper?.update();
    });
  }

  isServiceExpanded(index: number): boolean {
    return this.expandedServiceCards.has(index);
  }

  shouldShowServiceReadMore(index: number): boolean {
    return this.truncatedServiceCards.has(index);
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    setTimeout(() => {
      this.detectTruncatedServiceDescriptions();
      this.detectTruncatedReviews();
      this.testimonialSwiper?.update();
    }, 120);
  }

  private initializeTestimonialSwiper(): void {
    this.testimonialSwiper = new Swiper('.js-carousel-review', {
      loop: false,
      rewind: true,
      speed: 800,
      spaceBetween: 26,
      observer: true,
      observeParents: true,
      centeredSlides: false,
      watchOverflow: true,
      roundLengths: true,
      autoplay: {
        delay: 3200,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        0: {
          slidesPerView: 1,
          slidesPerGroup: 1,
          spaceBetween: 14,
        },
        900: {
          slidesPerView: 2,
          slidesPerGroup: 2,
          spaceBetween: 26,
        },
      },
      on: {
        resize: () => this.detectTruncatedReviews(),
      },
    });
  }

  private detectTruncatedReviews(): void {
    const nextTruncated = new Set<number>();

    this.reviewCaptions.forEach((captionRef, idx) => {
      const element = captionRef.nativeElement;
      const wasExpanded = this.expandedReviews.has(idx);

      if (wasExpanded) {
        element.classList.remove('review-item__caption--expanded');
      }

      const isTruncated = element.scrollHeight > element.clientHeight + 1;
      if (isTruncated) {
        nextTruncated.add(idx);
      }

      if (wasExpanded) {
        element.classList.add('review-item__caption--expanded');
      }
    });

    this.truncatedReviews = nextTruncated;
  }

  private detectTruncatedServiceDescriptions(): void {
    const nextTruncated = new Set<number>();

    this.serviceDescriptions.forEach((descriptionRef, idx) => {
      const element = descriptionRef.nativeElement;
      const wasExpanded = this.expandedServiceCards.has(idx);

      if (wasExpanded) {
        element.classList.remove('service-desc-text--expanded');
      }

      const isTruncated = element.scrollHeight > element.clientHeight + 1;
      if (isTruncated) {
        nextTruncated.add(idx);
      }

      if (wasExpanded) {
        element.classList.add('service-desc-text--expanded');
      }
    });

    this.truncatedServiceCards = nextTruncated;
    const nextExpanded = new Set<number>();
    this.expandedServiceCards.forEach((idx) => {
      if (nextTruncated.has(idx)) {
        nextExpanded.add(idx);
      }
    });
    this.expandedServiceCards = nextExpanded;
  }
}
