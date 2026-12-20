import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { PROJECTS, Project } from '../projects.data';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.css'
})
export class ProjectDetailComponent {
  project$ = this.route.paramMap.pipe(
    map((params): Project | undefined => PROJECTS.find((p) => p.slug === params.get('slug')))
  );

  constructor(private route: ActivatedRoute) {}
}
