
import { Component, inject, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../services/api';
import { Message } from '../../model/project.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})


export class Contact {

    message: WritableSignal<Message[]> = signal([]);
  
  private fb = inject(NonNullableFormBuilder);
  private api = inject(ApiService);

  sending = false;
  sentOk: boolean | null = null;
  errorMsg = '';

  contactForm = this.fb.group({
    nom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', Validators.required],
  });

  
sendMessage(): void {
  if (this.contactForm.invalid || this.sending) {
    this.contactForm.markAllAsTouched();
    return;
  }

  this.sending = true;
  this.sentOk = null;
  this.errorMsg = '';

  const formValue = this.contactForm.getRawValue();

  this.api.sendMessage(formValue).subscribe({
    next: (res: any) => {
      this.sending = false;
      this.sentOk = !!res?.success;

      if (this.sentOk) {
        const newMessage = new Message(
          formValue.nom,
          formValue.email,
          '',
          formValue.message
        );

        this.message.update(messages => [...messages, newMessage]);

        this.contactForm.reset();
      } else {
        this.errorMsg = res?.message || 'Échec de l’envoi.';
      }
    },
    error: (err) => {
      this.sending = false;
      this.sentOk = false;
      this.errorMsg = err?.message || 'Une erreur est survenue.';
    },
  });
}}
