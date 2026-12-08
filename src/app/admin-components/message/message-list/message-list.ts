import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Message, MESSAGE_STATUSES, MessageStatus } from '../../../models/message';
import { MessageService } from '../../../services/message-service';

@Component({
  selector: 'app-message-list',
  standalone: false,
  templateUrl: './message-list.html',
  styleUrl: './message-list.css'
})
export class MessageList implements OnInit {
  private readonly messageService = inject(MessageService);

  protected messages = signal<Message[]>([]);
  protected isLoading = signal(true);
  protected errors = signal<string[]>([]);   // ← YENİ

  protected pendingCount = computed(() =>
    this.messages().filter(m => m.messageStatus === 'Pending').length
  );

  ngOnInit(): void {
    this.loadMessages();
  }

  protected getStatusInfo(status: MessageStatus) {
    return MESSAGE_STATUSES.find(s => s.value === status);
  }

  // ← YENİ
  protected deleteMessage(message: Message): void {
    if (!confirm(`"${message.subject}" konulu mesaj silinsin mi?`)) return;

    this.errors.set([]);

    this.messageService.delete(message.id).subscribe({
      next: () => this.messages.update(list => list.filter(m => m.id !== message.id)),
      error: (err) => this.errors.set(err.error?.errors ?? ['Mesaj silinemedi.'])
    });
  }

  private loadMessages(): void {
    this.messageService.getAll().subscribe({
      next: (response) => {
        this.messages.set(response.data ?? []);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
