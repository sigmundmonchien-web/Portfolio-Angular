
import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { Project } from '../../model/project.model';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio{

  projects: WritableSignal<Project[]> = signal([]);

  constructor(private apiService: ApiService) {
      this.apiService.getProjects().subscribe({
    next: (data) => {
      console.log('[API RAW DATA]', data);
      console.log('[TYPE]', Array.isArray(data));
        console.log('[LENGTH]', data?.length);

      this.projects.set(data);
    }
  });
  
}
  imageUrl(fileName: string): string {
    return (
      'https://alberty.bes-webdeveloper-seraing.be/portfoliodynamique/admin/uploads/' +
      encodeURIComponent(fileName)
    );
  }
}
