import { Component } from '@angular/core';
import { PROJECTS, Project, ProjectCategory } from './projects.data';

type Filter = 'All' | ProjectCategory;

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css'
})
export class PortfolioComponent {
  readonly projects: Project[] = PROJECTS;

  // Only categories that actually have projects are offered as filters.
  readonly filters: Filter[] = [
    'All',
    ...(['Own Product', 'Professional', 'Client Work', 'Innovation'] as ProjectCategory[]).filter((c) =>
      PROJECTS.some((p) => p.category === c)
    )
  ];

  activeFilter: Filter = 'All';

  get visibleProjects(): Project[] {
    return this.activeFilter === 'All'
      ? this.projects
      : this.projects.filter((p) => p.category === this.activeFilter);
  }

  setFilter(filter: Filter): void {
    this.activeFilter = filter;
  }

  trackBySlug(_: number, project: Project): string {
    return project.slug;
  }

  badgeClass(category: ProjectCategory): string {
    return 'badge badge--' + category.toLowerCase().replace(/\s+/g, '-');
  }
}
