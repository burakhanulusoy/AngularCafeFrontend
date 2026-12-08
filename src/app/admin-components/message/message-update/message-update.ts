import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MESSAGE_STATUSES, MessageDetail, MessageStatus } from '../../../models/message';
import { MessageService } from '../../../services/message-service';

@Component({
  selector: 'app-message-update',
  standalone: false,
  templateUrl: './message-update.html',
  styleUrl: './message-update.css'
})
export class MessageUpdate implements OnInit {
  private readonly messageService = inject(MessageService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected message = signal<MessageDetail | null>(null);
  protected selectedStatus: MessageStatus = 'Pending';
  protected statuses = MESSAGE_STATUSES;

  protected errors = signal<string[]>([]);
  protected isSaving = signal(false);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;

    this.messageService.getById(id).subscribe({
      next: (response) => {
        this.message.set(response.data);
        if (response.data) {
          this.selectedStatus = response.data.messageStatus;
        }
      },
      error: (err) => this.errors.set(err.error?.errors ?? ['Mesaj yüklenemedi.'])
    });
  }

  protected updateStatus(): void {
    const message = this.message();
    if (!message || this.isSaving()) return;

    this.isSaving.set(true);
    this.errors.set([]);

    this.messageService.updateStatus({ id: message.id, messageStatus: this.selectedStatus }).subscribe({
      next: () => this.router.navigate(['/admin/messages']),
      error: (err) => {
        this.isSaving.set(false);
        this.errors.set(err.error?.errors ?? ['Durum güncellenemedi.']);
      }
    });
  }

  protected getReplyLink(message: MessageDetail): string {
    return `mailto:${message.email}?subject=${encodeURIComponent('Re: ' + message.subject)}`;
  }
}
