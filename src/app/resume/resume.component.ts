import { Component, OnInit } from '@angular/core';
import { ProgressService } from '../services/progress.service';

@Component({
  selector: 'app-resume',
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css',
  providers: [ProgressService],
})
export class ResumeComponent implements OnInit {

  education = [
    {
      title: 'Bengal College of Engineering and Technology',
      period: '2016 — 2020',
      description: 'I completed my Bachelor\'s degree in Electrical & Electronics Engineering, under the supervision(Board/Council) of the Maulana Abul Kalam Azad University of Technology.',
      expanded: false,
    },
    {
      title: 'Painta J.M. High School',
      period: '2016',
      description: 'Completed Higher Secondary(XII) under West Bengal Council of Higher Secondary Education.',
      expanded: false,
    },
    {
      title: 'Painta J.M. High School',
      period: '2014',
      description: 'Completed Secondary(X) under West Bengal Board of Secondary Education.',
      expanded: false,
    },
  ];

  experience = [
    {
      title: 'Ubq Technologies Pvt. Ltd.',
      period: '2022 — 2023',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis, consequuntur est odio architecto beatae recusandae dicta.',
      expanded: false,
    },
    {
      title: 'Jspider - Training & Development Center',
      period: '2022',
      description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloribus natus excepturi perferendis perspiciatis atque hic?',
      expanded: false,
    },
    {
      title: 'The Durgapur Projects Limited',
      period: '2019',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis tenetur et neque quod in omnis.',
      expanded: false,
    },
  ];


  progressData:any[] = [];
  progressDataForDesignAndTools:any[] = [];

  showAll = false;

  constructor(private progressService: ProgressService){};

  
  ngOnInit(): void {

    this.progressDataForDesignAndTools = this.progressService.getProgressDataForDesignAndTools();

    this.progressData = this.progressService.getProgressData();
    
  }

  toggleDescription(item: any) {
    item.expanded = !item.expanded;
  }

  showAllProgress(): void {
    this.showAll = !this.showAll;
  }

}
