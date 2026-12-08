import { Component, inject, OnInit, signal } from '@angular/core';
import { Contact } from '../../models/contact';
import { CreateMessage } from '../../models/message';
import { ContactService } from '../../services/contact-service';
import { MessageService } from '../../services/message-service';

@Component({
  selector: 'app-contact-section',
  standalone: false,
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.css'
})
export class ContactSection implements OnInit {
  private readonly contactService = inject(ContactService);
  private readonly messageService = inject(MessageService);

  // Backend'den gelen veri → signal
  protected contact = signal<Contact | null>(null);
  protected isLoading = signal(true);

  // Kullanıcının doldurduğu form → düz değişken
  protected newMessage: CreateMessage = this.createEmptyMessage();

  // Ekran durumları → signal
  protected errors = signal<string[]>([]);
  protected isSending = signal(false);
  protected isSent = signal(false);

  ngOnInit(): void {
    this.loadContact();
  }

  protected sendMessage(): void {
    // Zaten gönderiliyorsa ikinci tıklamayı yok say
    if (this.isSending()) return;

    this.isSending.set(true);
    this.errors.set([]);

    this.messageService.create(this.newMessage).subscribe({
      next: () => {
        this.isSending.set(false);
        this.isSent.set(true);
        this.newMessage = this.createEmptyMessage();

        // 5 saniye sonra başarı mesajını gizle
        setTimeout(() => this.isSent.set(false), 5000);
      },
      error: (err) => {
        this.isSending.set(false);
        this.errors.set(err.error?.errors ?? ['Mesaj gönderilemedi. Lütfen tekrar deneyin.']);
      }
    });
  }

  private loadContact(): void {
    this.contactService.getAll().subscribe({
      next: (response) => {
        this.contact.set(response.data?.at(-1) ?? null);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  private createEmptyMessage(): CreateMessage {
    return { name: '', email: '', subject: '', content: '' };
  }
}
