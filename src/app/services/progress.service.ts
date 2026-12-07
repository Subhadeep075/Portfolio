// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
export class ProgressService {

  progressDataForDesignAndTools = [
    { label: 'Web Design', width: '50%', percentage: '50%' },
    { label: 'Figma', width: '50%', percentage: '50%' },
    { label: 'NetBeans', width: '70%', percentage: '70%' },
    { label: 'Visual Studio Code', width: '80%', percentage: '80%' },
    { label: 'Eclipse', width: '50%', percentage: '50%' }
  ];

  progressData = [

    { label: 'Angular', width: '80%', percentage: '80%' },
    { label: 'HTML', width: '100%', percentage: '100%' },
    { label: 'CSS', width: '85%', percentage: '85%' },
    { label: 'Javascript', width: '70%', percentage: '70%' },
    { label: 'TypeScript', width: '70%', percentage: '70%' },
    { label: 'Node.js', width: '60%', percentage: '60%' },
    { label: 'Core Java', width: '89%', percentage: '89%' },
    { label: 'SQL', width: '89%', percentage: '89%' },

  ];

  getProgressData(): any[] {
    return this.progressData;
  }

  getProgressDataForDesignAndTools(): any[] {
    return this.progressDataForDesignAndTools
  }
}
