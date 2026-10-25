
import { Component, OnInit, inject, signal, WritableSignal, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { Competence, Technology } from '../../model/project.model';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements OnInit {
  private api = inject(ApiService);

  private readonly _competences: WritableSignal<Competence[]> = signal<Competence[]>([]);
  private readonly _technologies: WritableSignal<Technology[]> = signal<Technology[]>([]);

  readonly competences: Signal<Competence[]> = this._competences;
  readonly technologies: Signal<Technology[]> = this._technologies;

  loadingC = signal(false);
  loadingT = signal(false);
  errorC = signal<string>('');
  errorT = signal<string>('');

  ngOnInit(): void {
    this.loadingC.set(true);
    this.api.getCompetences().subscribe({
      next: (data) => {
        this.loadingC.set(false);
        this._competences.set(data);
      },
      error: (err) => {
        this.loadingC.set(false);
        this.errorC.set(err?.message || 'Erreur');
      },
    });

    this.loadingT.set(true);
    this.api.getTechnologies().subscribe({
      next: (data) => {
        this.loadingT.set(false);
        this._technologies.set(data);
      },
      error: (err) => {
        this.loadingT.set(false);
        this.errorT.set(err?.message || 'Erreur');
      },
    });
  }

  trackById = (_: number, item: any) => item?.id;
}
