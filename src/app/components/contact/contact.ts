import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { ApiError, ApiService } from '../../services/api';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private fb = inject(NonNullableFormBuilder);
  private api = inject(ApiService);

  sending = signal(false);
  sentOk = signal<boolean | null>(null);
  errorMsg = signal('');
  errorDetails = signal<string[]>([]);

  // Mêmes règles que l'API (MessageManager::validate)
  contactForm = this.fb.group({
    nom: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(5000)]],
    website: [''], // pot de miel anti-spam, caché aux humains
  });

  sendMessage(): void {
    if (this.contactForm.invalid || this.sending()) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.sending.set(true);
    this.sentOk.set(null);
    this.errorMsg.set('');
    this.errorDetails.set([]);

    this.api.sendMessage(this.contactForm.getRawValue()).subscribe({
      next: () => {
        this.sending.set(false);
        this.sentOk.set(true);
        this.contactForm.reset();
      },
      error: (err: ApiError) => {
        this.sending.set(false);
        this.sentOk.set(false);
        this.errorMsg.set(
          err.status === 429 ? 'Trop de messages envoyés. Réessayez dans une heure.' : err.message,
        );
        this.errorDetails.set(err.details);
      },
    });
  }
}
