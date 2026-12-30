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
      description: 'Joined as a Software Developer Trainee and was confirmed in December 2022. As part of the development team on Medics Easy, I built a subscription platform with four plans (MEAN stack), handling the frontend and backend, invoice generation and Razorpay payment integration. I also worked on the Angular doctor appointment portal, with its four-step offline booking flow, and on features for different Medics user versions such as BO Desktop. In a product support role, I resolved blocker, critical and high-priority issues and delivered enhancements.',
      expanded: false,
    },
    {
      title: 'JSpiders - Training & Development Center',
      period: '2022',
      description: 'Completed training in Java Full Stack Development.',
      expanded: false,
    },
    {
      title: 'The Durgapur Projects Limited',
      period: '2019',
      description: 'One-month internship in instrumentation and electrical engineering. I visited and studied control rooms and switchyards, and observed how electricity is generated and transmitted.',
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
